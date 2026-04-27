import type { Page } from '@playwright/test'

export class BasePage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async goto(path: string) {
    await this.page.goto(path)
    await this.page.waitForLoadState('domcontentloaded')
  }

  async getTitle(): Promise<string> {
    return this.page.title()
  }

  async isVisible(selector: string): Promise<boolean> {
    return this.page.locator(selector).isVisible()
  }

  async getText(selector: string): Promise<string> {
    return (await this.page.locator(selector).textContent()) || ''
  }

  async waitForElement(selector: string, timeout = 5000) {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout })
  }
}
