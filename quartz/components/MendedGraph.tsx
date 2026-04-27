import { h } from 'preact'
import { useStore } from '../store'
import { classNames } from '../util/lang'
import { i18n } from '../i18n'
import type { QuartzComponent, QuartzComponentProps } from './types'

export const MendedGraph: QuartzComponent = (props: QuartzComponentProps) => {
  const { displayClass, cfg } = props
  const { graphOpen, setGraphOpen } = useStore()
  
  // Minimal Czech functionalist approach: Clear hierarchy, functional interaction
  return (
    <div class={classNames(displayClass, 'mended-graph')}>
      <div class="graph-header">
        <h3 class="graph-title">{i18n(cfg.locale).components.graph.title}</h3>
        <button 
          class={classNames('graph-toggle', graphOpen && 'active')}
          onClick={() => setGraphOpen(!graphOpen)}
          aria-label="Toggle Global Graph"
          aria-expanded={graphOpen}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3" />
            <circle cx="19" cy="5" r="2" />
            <circle cx="5" cy="19" r="2" />
            <path d="M17.3 6.7l-3.3 3.3" />
            <path d="M10 14l-3.3 3.3" />
          </svg>
        </button>
      </div>
      
      <div class="graph-view-port">
        {/* Graph visualization will be injected here or rendered as a Canvas component */}
        <div id="graph-canvas-container" class={classNames('graph-canvas', graphOpen && 'global')}>
           {/* Placeholder for the D3/Pixi engine */}
        </div>
      </div>
    </div>
  )
}

MendedGraph.css = `
.mended-graph {
  padding: var(--ds-spacing-3);
  border: 1px solid var(--ds-border);
  border-radius: 8px;
  transition: all var(--ds-motion-duration-md) var(--ds-motion-easing);
  
  .graph-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--ds-spacing-2);
  }

  .graph-toggle {
    background: transparent;
    border: none;
    color: var(--ds-muted);
    cursor: pointer;
    padding: var(--ds-spacing-1);
    border-radius: 4px;
    transition: background var(--ds-motion-duration-sm);

    &:hover {
      background: var(--ds-surface);
      color: var(--ds-accent);
    }

    &.active {
      color: var(--ds-accent);
      background: rgba(0, 85, 255, 0.1);
    }
  }

  .graph-view-port {
    height: 250px;
    background: var(--ds-surface);
    border-radius: 4px;
    overflow: hidden;
    position: relative;
  }
}
`
