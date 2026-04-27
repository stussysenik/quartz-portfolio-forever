// @ts-expect-error

import { classNames } from '../util/lang'
import highlightDialScript from './scripts/highlightDial.inline'
import styles from './styles/highlightDial.scss'
import type { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from './types'

const HighlightDial: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <div class={classNames(displayClass, 'highlight-dial')}>
      <div class="dial-container">
        <div
          class="dial-dot"
          data-color="#ccff00"
          title="Electric Green"
          style="background: #ccff00"
        ></div>
        <div class="dial-dot" data-color="#00ffff" title="Cyan" style="background: #00ffff"></div>
        <div
          class="dial-dot"
          data-color="#ff00ff"
          title="Magenta"
          style="background: #ff00ff"
        ></div>
        <div class="dial-dot" data-color="#0066ff" title="Blue" style="background: #0066ff"></div>
      </div>
    </div>
  )
}

HighlightDial.beforeDOMLoaded = highlightDialScript
HighlightDial.css = styles

export default (() => HighlightDial) satisfies QuartzComponentConstructor
