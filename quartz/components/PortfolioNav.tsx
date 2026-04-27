import { classNames } from '../util/lang'
import { type FullSlug, resolveRelative } from '../util/path'
import type { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from './types'

type PortfolioLink = {
  href: string
  label: string
  description: string
}

interface Options {
  title?: string
  links?: PortfolioLink[]
}

const defaultLinks: PortfolioLink[] = [
  {
    href: 'index',
    label: 'Overview',
    description: 'Positioning, focus, and current availability.',
  },
  {
    href: 'works',
    label: 'Works',
    description: 'Shipped products, experiments, and live surfaces.',
  },
  {
    href: 'cv',
    label: 'CV',
    description: 'Role history, education, languages, and links.',
  },
  {
    href: 'labs',
    label: 'Labs',
    description: 'GPU, WASM, and browser-native technical studies.',
  },
  {
    href: 'computer-vision',
    label: 'Computer Vision',
    description: 'Research direction across AR, graphics, and edge AI.',
  },
  {
    href: 'process',
    label: 'Process',
    description: 'How the work is researched, built, and refined.',
  },
]

export default ((userOpts?: Partial<Options>) => {
  const opts: Options = {
    title: 'Selected Surfaces',
    links: defaultLinks,
    ...userOpts,
  }

  const PortfolioNav: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
    const currentSlug = fileData.slug!

    return (
      <nav class={classNames(displayClass, 'portfolio-nav')} aria-labelledby="portfolio-nav-title">
        <div class="portfolio-nav-header">
          <p class="portfolio-nav-kicker">Portfolio</p>
          <h2 id="portfolio-nav-title">{opts.title}</h2>
        </div>
        <ul>
          {opts.links?.map((link) => {
            const href = resolveRelative(currentSlug, link.href as FullSlug)
            const isActive = currentSlug === link.href

            return (
              <li>
                <a href={href} aria-current={isActive ? 'page' : undefined}>
                  <span class="portfolio-nav-label">{link.label}</span>
                  <span class="portfolio-nav-description">{link.description}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    )
  }

  return PortfolioNav
}) satisfies QuartzComponentConstructor<Partial<Options> | undefined>
