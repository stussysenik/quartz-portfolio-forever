import { execFileSync } from 'child_process'
import { type FullSlug, joinSegments, type SimpleSlug, simplifySlug } from '../../util/path'
import {
  computeTemporalMetrics,
  getTemporalGitLogArgs,
  parseTemporalGitLog,
  type TemporalIndexEntry,
} from '../../util/temporal'
import type { QuartzEmitterPlugin } from '../types'
import { write } from './helpers'

interface Options {
  slug: FullSlug
}

const defaultOptions: Options = {
  slug: 'static/temporalIndex' as FullSlug,
}

export const TemporalIndex: QuartzEmitterPlugin<Partial<Options>> = (userOpts) => {
  const opts = { ...defaultOptions, ...userOpts }

  return {
    name: 'TemporalIndex',
    async *emit(ctx, content) {
      const slugBySimple = new Map<SimpleSlug, FullSlug>()
      const backlinkCounts = new Map<SimpleSlug, number>()

      for (const [_tree, file] of content) {
        const fullSlug = file.data.slug!
        const simpleSlug = simplifySlug(fullSlug)
        slugBySimple.set(simpleSlug, fullSlug)
        backlinkCounts.set(simpleSlug, 0)
      }

      for (const [_tree, file] of content) {
        for (const link of file.data.links ?? []) {
          if (backlinkCounts.has(link)) {
            backlinkCounts.set(link, (backlinkCounts.get(link) ?? 0) + 1)
          }
        }
      }

      const entries: TemporalIndexEntry[] = content
        .map(([_tree, file]) => {
          const relativePath = joinSegments(ctx.argv.directory, file.data.relativePath!) as string
          const simpleSlug = simplifySlug(file.data.slug!)
          let rawGitLog = ''

          try {
            rawGitLog = execFileSync('git', getTemporalGitLogArgs(relativePath), {
              cwd: process.cwd(),
              encoding: 'utf8',
              stdio: ['ignore', 'pipe', 'ignore'],
            })
          } catch {
            rawGitLog = ''
          }

          const backlinkCount = backlinkCounts.get(simpleSlug) ?? 0
          const temporal = computeTemporalMetrics(
            parseTemporalGitLog(rawGitLog),
            file.data.text ?? '',
            backlinkCount,
          )

          const fallbackDate =
            file.data.dates?.modified ?? file.data.dates?.published ?? file.data.dates?.created
          if (!temporal.createdAt && fallbackDate) {
            temporal.createdAt = fallbackDate.toISOString()
          }
          if (!temporal.updatedAt && fallbackDate) {
            temporal.updatedAt = fallbackDate.toISOString()
          }

          return {
            slug: file.data.slug!,
            title: file.data.frontmatter?.title ?? file.data.slug!,
            filePath: file.data.relativePath!,
            tags: file.data.frontmatter?.tags ?? [],
            links: (file.data.links ?? []).map((link) => slugBySimple.get(link) ?? link),
            backlinkCount,
            temporal,
          }
        })
        .sort((left, right) => {
          const velocityDelta = right.temporal.velocityScore - left.temporal.velocityScore
          if (velocityDelta !== 0) return velocityDelta

          const rightUpdated = right.temporal.updatedAt
            ? new Date(right.temporal.updatedAt).getTime()
            : 0
          const leftUpdated = left.temporal.updatedAt
            ? new Date(left.temporal.updatedAt).getTime()
            : 0
          if (rightUpdated !== leftUpdated) return rightUpdated - leftUpdated

          return left.title.localeCompare(right.title)
        })

      yield write({
        ctx,
        slug: opts.slug,
        ext: '.json',
        content: JSON.stringify(entries),
      })
    },
  }
}
