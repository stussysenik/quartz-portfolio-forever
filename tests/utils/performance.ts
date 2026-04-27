import type { Page } from '@playwright/test'

export interface PerformanceMetrics {
  lcp: number | null
  cls: number | null
  inp: number | null
  fcp: number | null
  ttfb: number | null
  fid: number | null
  tti: number | null
  domContentLoaded: number
  loadComplete: number
}

export async function measurePerformanceMetrics(page: Page): Promise<PerformanceMetrics> {
  const metrics = await page.evaluate(() => {
    const perf = performance
    const nav = perf.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
    const paint = perf.getEntriesByType('paint')

    const fcpEntry = paint.find((p) => p.name === 'first-contentful-paint')
    const lcpEntries = (perf as any).getEntriesByType?.('largest-contentful-paint') || []
    const lcpEntry = lcpEntries[lcpEntries.length - 1]

    return {
      fcp: fcpEntry?.startTime || null,
      lcp: lcpEntry?.startTime || null,
      ttfb: nav?.responseStart || null,
      domContentLoaded: nav?.domContentLoadedEventEnd || 0,
      loadComplete: nav?.loadEventEnd || 0,
    }
  })

  const webVitals = await page.evaluate(async () => {
    return new Promise<any>((resolve) => {
      let cls = 0
      let inp = 0
      let fid: number | null = null

      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'layout-shift' && !(entry as any).hadRecentInput) {
            cls += (entry as any).value
          }
          if (entry.entryType === 'first-input') {
            fid = (entry as any).processingStart - entry.startTime
          }
          if ((entry as any).interactionId) {
            const duration = (entry as any).duration
            if (duration > inp) inp = duration
          }
        }
      })

      try {
        observer.observe({ entryTypes: ['layout-shift', 'first-input', 'event'] })
      } catch (e) {
        // Some entryTypes may not be supported
      }

      setTimeout(() => {
        observer.disconnect()
        resolve({ cls, inp, fid })
      }, 1000)
    })
  })

  return {
    lcp: metrics.lcp,
    cls: webVitals.cls || 0,
    inp: webVitals.inp || 0,
    fcp: metrics.fcp,
    ttfb: metrics.ttfb,
    fid: webVitals.fid,
    tti: metrics.domContentLoaded,
    domContentLoaded: metrics.domContentLoaded,
    loadComplete: metrics.loadComplete,
  }
}

export function assertPerformanceMetrics(metrics: PerformanceMetrics) {
  const failures: string[] = []

  if (metrics.lcp !== null && metrics.lcp > 2500) {
    failures.push(`LCP ${metrics.lcp.toFixed(0)}ms > 2500ms threshold`)
  }
  if (metrics.cls !== null && metrics.cls > 0.1) {
    failures.push(`CLS ${metrics.cls.toFixed(3)} > 0.1 threshold`)
  }
  if (metrics.inp !== null && metrics.inp > 200) {
    failures.push(`INP ${metrics.inp.toFixed(0)}ms > 200ms threshold`)
  }
  if (metrics.fcp !== null && metrics.fcp > 1800) {
    failures.push(`FCP ${metrics.fcp.toFixed(0)}ms > 1800ms threshold`)
  }
  if (metrics.ttfb !== null && metrics.ttfb > 600) {
    failures.push(`TTFB ${metrics.ttfb.toFixed(0)}ms > 600ms threshold`)
  }

  return failures
}

export async function simulateUserInteraction(page: Page) {
  await page.mouse.move(100, 100)
  await page.mouse.click(100, 100)
  await page.keyboard.press('Tab')
  await page.waitForTimeout(200)
}
