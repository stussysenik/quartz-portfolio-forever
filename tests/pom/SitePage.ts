import { expect, type Page } from '@playwright/test'
import { BasePage } from './BasePage'

export class SitePage extends BasePage {
  readonly searchButton: import('@playwright/test').Locator
  readonly darkModeToggle: import('@playwright/test').Locator
  readonly toc: import('@playwright/test').Locator
  readonly graphView: import('@playwright/test').Locator

  constructor(page: Page) {
    super(page)
    this.searchButton = page.locator('[data-search]').or(page.locator('.search')).first()
    this.darkModeToggle = page.locator('[data-theme-toggle]').or(page.locator('.darkmode')).first()
    this.toc = page.locator('.toc').first()
    this.graphView = page.locator('.graph').or(page.locator('#graph-container')).first()
  }

  async navigateTo(slug: string) {
    const path = slug ? `/${slug}` : '/'
    await this.goto(path)
  }

  async openSearch() {
    await this.searchButton.click()
    await this.page.waitForSelector('.search-modal, [data-search-modal]', { timeout: 3000 })
  }

  async searchFor(query: string) {
    await this.openSearch()
    const input = this.page.locator('.search-modal input, [data-search-modal] input').first()
    await input.fill(query)
    await this.page.waitForTimeout(500)
  }

  async toggleDarkMode() {
    await this.darkModeToggle.click()
    await this.page.waitForTimeout(300)
  }

  async getTocItems(): Promise<string[]> {
    const items = await this.page.locator('.toc li a').allTextContents()
    return items
  }

  async clickTocLink(text: string) {
    await this.page.locator('.toc li a', { hasText: text }).click()
    await this.page.waitForTimeout(300)
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url()
  }

  async verifySpaNavigation(fromSlug: string, toSlug: string) {
    await this.navigateTo(fromSlug)
    const startUrl = await this.getCurrentUrl()

    const link = this.page.locator(`a[href="/${toSlug}"], a[href="./${toSlug}"]`).first()
    if (await link.isVisible()) {
      await link.scrollIntoViewIfNeeded()
      await link.click()
      await this.page.waitForURL(new RegExp(`/${toSlug}(?:$|[#?])`))
      const endUrl = this.page.url()
      expect(endUrl).not.toBe(startUrl)
      expect(endUrl).toContain(toSlug)
    }
  }

  async expectExplorerLink(title: string) {
    await expect(this.page.getByRole('link', { name: title, exact: true })).toBeVisible()
  }

  async expectExplorerLinkMissing(title: string) {
    await expect(this.page.getByRole('link', { name: title, exact: true })).toHaveCount(0)
  }
}
