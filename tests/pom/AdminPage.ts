import { Page, expect } from "@playwright/test"
import { BasePage } from "./BasePage"

export class AdminPage extends BasePage {
  readonly loginButton: import("@playwright/test").Locator
  readonly cmsHeader: import("@playwright/test").Locator

  constructor(page: Page) {
    super(page)
    this.loginButton = page.locator("button", { hasText: /login|sign in/i }).or(page.locator("[data-testid='login-button']")).first()
    this.cmsHeader = page.locator("header").or(page.locator(".cms-header")).first()
  }

  async gotoAdmin() {
    await this.goto("/static/admin/index.html")
    await this.page.waitForTimeout(2000)
  }

  async isLoaded(): Promise<boolean> {
    const hasScript = await this.page.locator("script[src*='decap-cms']").count() > 0
    const hasBody = await this.page.locator("body").count() > 0
    return hasScript && hasBody
  }

  async getAuthEndpointUrl(): Promise<string | null> {
    const content = await this.page.content()
    const match = content.match(/auth_endpoint["']?\s*:\s*["']?([^"']+)/)
    return match ? match[1] : null
  }

  async getBaseUrl(): Promise<string | null> {
    const content = await this.page.content()
    const match = content.match(/base_url["']?\s*:\s*["']([^"']+)/)
    return match ? match[1] : null
  }

  async verifyCloudinaryConfigPresent(): Promise<boolean> {
    const content = await this.page.content()
    return content.includes("cloudinary") || content.includes("media_library")
  }

  async verifyBackendConfig(): Promise<{ name: string | null; repo: string | null; branch: string | null }> {
    const content = await this.page.content()
    const nameMatch = content.match(/name\s*:\s*["']github["']/)
    const repoMatch = content.match(/repo\s*:\s*["']([^"']+)/)
    const branchMatch = content.match(/branch\s*:\s*["']([^"']+)/)
    
    return {
      name: nameMatch ? "github" : null,
      repo: repoMatch ? repoMatch[1] : null,
      branch: branchMatch ? branchMatch[1] : null,
    }
  }

  async triggerLoginFlow() {
    await this.gotoAdmin()
    await this.page.waitForTimeout(1000)
    
    const buttons = await this.page.locator("button").all()
    for (const btn of buttons) {
      const text = await btn.textContent()
      if (text && /login|sign in|authenticate/i.test(text)) {
        const href = await btn.getAttribute("href")
        if (href) {
          return href
        }
      }
    }
    return null
  }
}
