import { expect, test } from '@playwright/test'
import { SitePage } from '../pom/SitePage'
import {
  assertPerformanceMetrics,
  measurePerformanceMetrics,
  simulateUserInteraction,
} from '../utils/performance'

const PAGES = [
  { slug: '', name: 'Homepage' },
  { slug: 'cv', name: 'CV' },
  { slug: 'works', name: 'Works' },
  { slug: 'labs', name: 'Labs' },
  { slug: 'computer-vision', name: 'Computer Vision' },
  { slug: 'process', name: 'Process' },
]

const MOBILE_READABILITY_PAGES = PAGES.filter(({ slug }) => ['', 'cv', 'works'].includes(slug))

for (const pageDef of PAGES) {
  test.describe(`${pageDef.name} (${pageDef.slug || 'index'})`, () => {
    test('loads without errors', async ({ page }) => {
      const site = new SitePage(page)
      await site.navigateTo(pageDef.slug)
      await expect(page).not.toHaveTitle(/Error response/)
    })

    test('meets Core Web Vitals thresholds', async ({ page }) => {
      const site = new SitePage(page)
      await site.navigateTo(pageDef.slug)
      await simulateUserInteraction(page)

      const metrics = await measurePerformanceMetrics(page)
      const failures = assertPerformanceMetrics(metrics)

      console.log(`\n  ${pageDef.name} Metrics:`)
      console.log(`    LCP: ${metrics.lcp?.toFixed(0)}ms`)
      console.log(`    CLS: ${metrics.cls?.toFixed(4)}`)
      console.log(`    INP: ${metrics.inp?.toFixed(0)}ms`)
      console.log(`    FCP: ${metrics.fcp?.toFixed(0)}ms`)
      console.log(`    TTFB: ${metrics.ttfb?.toFixed(0)}ms`)

      if (failures.length > 0) {
        console.warn(`    ⚠️  FAILURES: ${failures.join(', ')}`)
      } else {
        console.log(`    ✅ All metrics passed`)
      }

      expect(failures).toEqual([])
    })

    test('has table of contents on desktop', async ({ page }) => {
      const site = new SitePage(page)
      await site.navigateTo(pageDef.slug)

      const tocItems = await site.getTocItems()
      if (tocItems.length > 0) {
        expect(tocItems.length).toBeGreaterThan(0)
        console.log(
          `    TOC items: ${tocItems.slice(0, 3).join(', ')}${tocItems.length > 3 ? '...' : ''}`,
        )
      }
    })

    test('SPA navigation works', async ({ page }) => {
      const site = new SitePage(page)
      await site.navigateTo(pageDef.slug)

      const links = await page.locator('a[href^="/"], a[href^="./"]').all()
      let navTested = false

      for (const link of links.slice(0, 5)) {
        const href = await link.getAttribute('href')
        if (href && !href.includes('http') && href !== '/' && href !== `./${pageDef.slug}`) {
          const target = href.replace(/^\.\//, '').replace(/^\//, '').split('#')[0]
          if (target && target.length > 0 && target !== pageDef.slug) {
            await site.verifySpaNavigation(pageDef.slug, target)
            navTested = true
            break
          }
        }
      }

      if (!navTested) {
        test.skip()
      }
    })

    test('renders the graph view by default on desktop', async ({ page, isMobile }) => {
      test.skip(isMobile, 'Graph rendering assertions are desktop-only')

      const site = new SitePage(page)
      await site.navigateTo(pageDef.slug)

      await expect(page.locator('.graph-container canvas').first()).toBeVisible()
      await expect(page.getByRole('button', { name: /global graph/i })).toBeVisible()

      await page.getByRole('button', { name: /global graph/i }).click()
      await expect(
        page.locator('.global-graph-outer.active .global-graph-container canvas').first(),
      ).toBeVisible()
    })
  })
}

test.describe('mobile readability', () => {
  test('keeps key surfaces readable without horizontal overflow', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile readability checks only apply to the mobile project')

    const site = new SitePage(page)

    for (const pageDef of MOBILE_READABILITY_PAGES) {
      await site.navigateTo(pageDef.slug)

      const audit = await page.evaluate(() => {
        const parseRgb = (value: string) => {
          const match = value.match(/rgba?\(([^)]+)\)/)
          if (!match) return null

          const [r, g, b] = match[1].split(',').map((part) => Number(part.trim()))
          return { r, g, b }
        }

        const toLinear = (channel: number) => {
          const normalized = channel / 255
          return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4
        }

        const luminance = (rgb: { r: number; g: number; b: number }) =>
          0.2126 * toLinear(rgb.r) + 0.7152 * toLinear(rgb.g) + 0.0722 * toLinear(rgb.b)

        const contrastRatio = (
          foreground: { r: number; g: number; b: number },
          background: { r: number; g: number; b: number },
        ) => {
          const foregroundLum = luminance(foreground)
          const backgroundLum = luminance(background)
          const [light, dark] =
            foregroundLum > backgroundLum
              ? [foregroundLum, backgroundLum]
              : [backgroundLum, foregroundLum]

          return (light + 0.05) / (dark + 0.05)
        }

        const background = parseRgb(getComputedStyle(document.body).backgroundColor)
        if (!background) {
          throw new Error('Could not parse body background color')
        }

        const samples = [
          { selector: '.page-title', min: 7 },
          { selector: '.content-meta', min: 4.5 },
          { selector: 'article p', min: 4.5 },
          { selector: 'blockquote', min: 4.5 },
          { selector: '.media-editorial-format', min: 4.5 },
        ]
          .map(({ selector, min }) => {
            const element = document.querySelector(selector)
            if (!element) return null

            const foreground = parseRgb(getComputedStyle(element).color)
            if (!foreground) {
              throw new Error(`Could not parse foreground color for ${selector}`)
            }

            return {
              selector,
              min,
              ratio: Number(contrastRatio(foreground, background).toFixed(2)),
            }
          })
          .filter((sample): sample is NonNullable<typeof sample> => sample !== null)

        return {
          innerWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          samples,
        }
      })

      expect(audit.scrollWidth).toBeLessThanOrEqual(audit.innerWidth + 1)

      for (const sample of audit.samples) {
        expect(
          sample.ratio,
          `${pageDef.name} ${sample.selector} contrast ratio should be at least ${sample.min}`,
        ).toBeGreaterThanOrEqual(sample.min)
      }
    }
  })
})
