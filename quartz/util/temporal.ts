export type TemporalCommit = {
  hash: string
  authoredAt: Date
  author: string
  additions: number
  deletions: number
}

export type TemporalMetrics = {
  createdAt: string | null
  updatedAt: string | null
  commitCount: number
  authorCount: number
  additions: number
  deletions: number
  netChange: number
  recentCommitCount7d: number
  recentCommitCount30d: number
  recentNetChange7d: number
  recentNetChange30d: number
  wordCount: number
  velocityScore: number
}

export type TemporalIndexEntry = {
  slug: string
  title: string
  filePath: string
  tags: string[]
  links: string[]
  backlinkCount: number
  temporal: TemporalMetrics
}

const COMMIT_MARKER = '__QUARTZ_TEMPORAL_COMMIT__'
const DAY_MS = 24 * 60 * 60 * 1000

export function getTemporalGitLogArgs(relativePath: string): string[] {
  return [
    'log',
    '--follow',
    `--format=${COMMIT_MARKER}%n%H%x09%aI%x09%an`,
    '--numstat',
    '--',
    relativePath,
  ]
}

export function parseTemporalGitLog(raw: string): TemporalCommit[] {
  const commits: TemporalCommit[] = []
  const lines = raw.split(/\r?\n/)

  let current:
    | {
        hash: string
        authoredAt: Date
        author: string
        additions: number
        deletions: number
      }
    | undefined

  const flush = () => {
    if (!current) return
    commits.push({
      hash: current.hash,
      authoredAt: current.authoredAt,
      author: current.author,
      additions: current.additions,
      deletions: current.deletions,
    })
    current = undefined
  }

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx]!.trimEnd()
    if (line === COMMIT_MARKER) {
      flush()
      const metadata = lines[++idx]
      if (!metadata) continue
      const [hash, isoDate, author] = metadata.split('\t')
      if (!hash || !isoDate || !author) continue
      current = {
        hash,
        authoredAt: new Date(isoDate),
        author,
        additions: 0,
        deletions: 0,
      }
      continue
    }

    if (!current || line === '') continue
    const [rawAdditions, rawDeletions] = line.split('\t')
    if (!rawAdditions || !rawDeletions) continue

    const additions = rawAdditions === '-' ? 0 : Number.parseInt(rawAdditions, 10)
    const deletions = rawDeletions === '-' ? 0 : Number.parseInt(rawDeletions, 10)
    if (!Number.isNaN(additions)) current.additions += additions
    if (!Number.isNaN(deletions)) current.deletions += deletions
  }

  flush()
  return commits
}

export function countWords(text: string): number {
  const trimmed = text.trim()
  if (trimmed === '') {
    return 0
  }

  return trimmed.split(/\s+/).length
}

export function computeVelocityScore(input: {
  recentCommitCount7d: number
  recentCommitCount30d: number
  recentNetChange30d: number
  backlinkCount: number
}): number {
  const changeWeight = Math.min(Math.abs(input.recentNetChange30d), 500) / 25
  const backlinkWeight = Math.min(input.backlinkCount, 20) * 0.5
  return Number.parseFloat(
    (
      input.recentCommitCount7d * 8 +
      input.recentCommitCount30d * 2 +
      changeWeight +
      backlinkWeight
    ).toFixed(2),
  )
}

export function computeTemporalMetrics(
  commits: TemporalCommit[],
  text: string,
  backlinkCount: number,
  now: Date = new Date(),
): TemporalMetrics {
  if (commits.length === 0) {
    return {
      createdAt: null,
      updatedAt: null,
      commitCount: 0,
      authorCount: 0,
      additions: 0,
      deletions: 0,
      netChange: 0,
      recentCommitCount7d: 0,
      recentCommitCount30d: 0,
      recentNetChange7d: 0,
      recentNetChange30d: 0,
      wordCount: countWords(text),
      velocityScore: 0,
    }
  }

  const sorted = [...commits].sort(
    (left, right) => left.authoredAt.getTime() - right.authoredAt.getTime(),
  )
  const authors = new Set(sorted.map((commit) => commit.author))
  const additions = sorted.reduce((sum, commit) => sum + commit.additions, 0)
  const deletions = sorted.reduce((sum, commit) => sum + commit.deletions, 0)

  const recent7d = sorted.filter(
    (commit) => now.getTime() - commit.authoredAt.getTime() <= 7 * DAY_MS,
  )
  const recent30d = sorted.filter(
    (commit) => now.getTime() - commit.authoredAt.getTime() <= 30 * DAY_MS,
  )

  const recentNetChange7d = recent7d.reduce(
    (sum, commit) => sum + commit.additions - commit.deletions,
    0,
  )
  const recentNetChange30d = recent30d.reduce(
    (sum, commit) => sum + commit.additions - commit.deletions,
    0,
  )

  const velocityScore = computeVelocityScore({
    recentCommitCount7d: recent7d.length,
    recentCommitCount30d: recent30d.length,
    recentNetChange30d,
    backlinkCount,
  })

  return {
    createdAt: sorted[0]!.authoredAt.toISOString(),
    updatedAt: sorted.at(-1)!.authoredAt.toISOString(),
    commitCount: sorted.length,
    authorCount: authors.size,
    additions,
    deletions,
    netChange: additions - deletions,
    recentCommitCount7d: recent7d.length,
    recentCommitCount30d: recent30d.length,
    recentNetChange7d,
    recentNetChange30d,
    wordCount: countWords(text),
    velocityScore,
  }
}
