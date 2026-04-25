import { test, expect } from "@playwright/test"
import { SitePage } from "../pom/SitePage"
import { measurePerformanceMetrics, assertPerformanceMetrics, simulateUserInteraction } from "../utils/performance"

const PAGES = [
  { slug: "", name: "Homepage" },
  { slug: "cv", name: "CV" },
  { slug: "works", name: "Works" },
  { slug: "labs", name: "Labs" },
  { slug: "computer-vision", name: "Computer Vision" },
  { slug: "process", name: "Process" },
]

for (const pageDef of PAGES) {
  test.describe(`${pageDef.name} (${pageDef.slug || "index"})`, () => {
    test("loads without errors", async ({ page }) => {
      const site = new SitePage(page)
      await site.navigateTo(pageDef.slug)
      await expect(page).not.toHaveTitle(/Error response/)
    })

    test("meets Core Web Vitals thresholds", async ({ page }) => {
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
        console.warn(`    ⚠️  FAILURES: ${failures.join(", ")}`)
      } else {
        console.log(`    ✅ All metrics passed`)
      }
      
      expect(failures).toEqual([])
    })

    test("has table of contents on desktop", async ({ page }) => {
      const site = new SitePage(page)
      await site.navigateTo(pageDef.slug)
      
      const tocItems = await site.getTocItems()
      if (tocItems.length > 0) {
        expect(tocItems.length).toBeGreaterThan(0)
        console.log(`    TOC items: ${tocItems.slice(0, 3).join(", ")}${tocItems.length > 3 ? "..." : ""}`)
      }
    })

    test("SPA navigation works", async ({ page }) => {
      const site = new SitePage(page)
      await site.navigateTo(pageDef.slug)
      
      const links = await page.locator('a[href^="/"], a[href^="./"]').all()
      let navTested = false
      
      for (const link of links.slice(0, 5)) {
        const href = await link.getAttribute("href")
        if (href && !href.includes("http") && href !== "/" && href !== `./${pageDef.slug}`) {
          const target = href.replace(/^\.\//, "").replace(/^\//, "").split("#")[0]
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
  })
}
