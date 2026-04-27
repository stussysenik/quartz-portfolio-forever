import { classNames } from '../util/lang'
// @ts-expect-error
import script from './scripts/temporalExplorer.inline'
import style from './styles/temporalExplorer.scss'
import type { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from './types'

interface Options {
  title?: string
  limit: number
  defaultSort: 'velocity' | 'recent' | 'commits' | 'backlinks'
}

const defaultOptions: Options = {
  title: 'Pulse',
  limit: 8,
  defaultSort: 'velocity',
}

export default ((userOpts?: Partial<Options>) => {
  const opts = { ...defaultOptions, ...userOpts }

  const TemporalExplorer: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
    return (
      <section
        class={classNames(displayClass, 'temporal-explorer')}
        data-limit={opts.limit}
        data-default-sort={opts.defaultSort}
      >
        <div class="temporal-explorer-header">
          <h2>{opts.title}</h2>
          <p>Track which pages are moving fastest.</p>
        </div>
        <div class="temporal-explorer-controls">
          <label>
            <span>Sort</span>
            <select class="temporal-sort">
              <option value="velocity">Fastest changing</option>
              <option value="recent">Most recent</option>
              <option value="commits">Most edited</option>
              <option value="backlinks">Most linked</option>
            </select>
          </label>
          <label>
            <span>Filter</span>
            <input class="temporal-filter" type="search" placeholder="Title or tag" />
          </label>
        </div>
        <ol class="temporal-list">
          <li class="temporal-empty">Loading temporal index…</li>
        </ol>
      </section>
    )
  }

  TemporalExplorer.css = style
  TemporalExplorer.afterDOMLoaded = script
  return TemporalExplorer
}) satisfies QuartzComponentConstructor
