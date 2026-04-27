import { type FullSlug, resolveRelative } from '../../util/path'
import type { TemporalIndexEntry } from '../../util/temporal'

type SortMode = 'velocity' | 'recent' | 'commits' | 'backlinks'

let temporalIndexPromise: Promise<TemporalIndexEntry[]> | null = null

function loadTemporalIndex() {
  temporalIndexPromise ??= fetch('/static/temporalIndex.json').then(async (response) => {
    if (!response.ok) {
      throw new Error(`Temporal index request failed with ${response.status}`)
    }

    return (await response.json()) as TemporalIndexEntry[]
  })
  return temporalIndexPromise
}

function formatDate(iso: string | null): string {
  if (!iso) return 'No history yet'
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso))
}

function formatSignedDelta(value: number): string {
  return value > 0 ? `+${value}` : `${value}`
}

function compareByMode(mode: SortMode, left: TemporalIndexEntry, right: TemporalIndexEntry) {
  if (mode === 'recent') {
    return (
      new Date(right.temporal.updatedAt ?? 0).getTime() -
        new Date(left.temporal.updatedAt ?? 0).getTime() ||
      right.temporal.commitCount - left.temporal.commitCount
    )
  }

  if (mode === 'commits') {
    return (
      right.temporal.commitCount - left.temporal.commitCount ||
      new Date(right.temporal.updatedAt ?? 0).getTime() -
        new Date(left.temporal.updatedAt ?? 0).getTime()
    )
  }

  if (mode === 'backlinks') {
    return (
      right.backlinkCount - left.backlinkCount ||
      right.temporal.velocityScore - left.temporal.velocityScore
    )
  }

  return (
    right.temporal.velocityScore - left.temporal.velocityScore ||
    new Date(right.temporal.updatedAt ?? 0).getTime() -
      new Date(left.temporal.updatedAt ?? 0).getTime()
  )
}

function renderTemporalExplorer(
  container: HTMLElement,
  currentSlug: FullSlug,
  entries: TemporalIndexEntry[],
) {
  const list = container.querySelector('.temporal-list') as HTMLOListElement | null
  const sortSelect = container.querySelector('.temporal-sort') as HTMLSelectElement | null
  const filterInput = container.querySelector('.temporal-filter') as HTMLInputElement | null
  if (!list || !sortSelect || !filterInput) return

  const defaultSort = (container.dataset.defaultSort as SortMode | undefined) ?? 'velocity'
  const limit = Number.parseInt(container.dataset.limit ?? '8', 10)
  sortSelect.value = defaultSort

  const update = () => {
    const mode = (sortSelect.value as SortMode) || defaultSort
    const needle = filterInput.value.trim().toLowerCase()
    const filtered = entries
      .filter((entry) => {
        if (needle === '') return true
        const haystack = `${entry.title} ${entry.filePath} ${entry.tags.join(' ')}`.toLowerCase()
        return haystack.includes(needle)
      })
      .sort((left, right) => compareByMode(mode, left, right))
      .slice(0, Number.isFinite(limit) ? limit : 8)

    list.replaceChildren()
    if (filtered.length === 0) {
      const empty = document.createElement('li')
      empty.className = 'temporal-empty'
      empty.textContent = 'No pages match this filter.'
      list.appendChild(empty)
      return
    }

    for (const entry of filtered) {
      const item = document.createElement('li')
      item.className = 'temporal-item'
      if (entry.slug === currentSlug) {
        item.classList.add('is-current')
      }

      const link = document.createElement('a')
      link.className = 'internal temporal-link'
      link.href = resolveRelative(currentSlug, entry.slug as FullSlug)

      const title = document.createElement('span')
      title.className = 'temporal-title'
      title.textContent = entry.title

      const meta = document.createElement('span')
      meta.className = 'temporal-meta'
      meta.textContent = `${formatDate(entry.temporal.updatedAt)} · ${entry.temporal.commitCount} commits · v${entry.temporal.velocityScore}`

      const badges = document.createElement('span')
      badges.className = 'temporal-badges'
      badges.innerHTML = [
        `<span>${formatSignedDelta(entry.temporal.recentNetChange30d)}</span>`,
        `<span>${entry.backlinkCount} backlinks</span>`,
      ].join('')

      link.append(title, meta)
      item.append(link, badges)
      list.appendChild(item)
    }
  }

  sortSelect.addEventListener('change', update)
  filterInput.addEventListener('input', update)
  window.addCleanup(() => {
    sortSelect.removeEventListener('change', update)
    filterInput.removeEventListener('input', update)
  })

  update()
}

document.addEventListener('nav', async (event: CustomEventMap['nav']) => {
  const containers = [...document.getElementsByClassName('temporal-explorer')] as HTMLElement[]
  if (containers.length === 0) return

  try {
    const entries = await loadTemporalIndex()
    for (const container of containers) {
      renderTemporalExplorer(container, event.detail.url, entries)
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to load temporal index'
    for (const container of containers) {
      const list = container.querySelector('.temporal-list')
      if (!list) continue
      list.replaceChildren()
      const item = document.createElement('li')
      item.className = 'temporal-empty'
      item.textContent = message
      list.appendChild(item)
    }
  }
})
