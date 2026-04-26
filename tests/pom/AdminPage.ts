import { Page, expect } from "@playwright/test"
import { BasePage } from "./BasePage"

export class AdminPage extends BasePage {
  readonly loginButton: import("@playwright/test").Locator
  readonly cmsHeader: import("@playwright/test").Locator

  constructor(page: Page) {
    super(page)
    this.loginButton = page
      .locator("button", { hasText: /login|sign in/i })
      .or(page.locator("[data-testid='login-button']"))
      .first()
    this.cmsHeader = page.locator("header").or(page.locator(".cms-header")).first()
  }

  async gotoAdmin() {
    await this.goto("/static/admin/index.html")
    await this.page.waitForLoadState("networkidle")
  }

  async waitForCollections() {
    if (await this.loginButton.isVisible().catch(() => false)) {
      await this.loginButton.click()
    }
    await expect(this.page.getByRole("link", { name: /new page/i })).toBeVisible({ timeout: 30000 })
  }

  async isLoaded(): Promise<boolean> {
    const hasScript = (await this.page.locator("script[src*='decap-cms']").count()) > 0
    const hasBody = (await this.page.locator("body").count()) > 0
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

  async getResolvedConfig(): Promise<{
    mode: string | null
    config: Record<string, unknown> | null
  }> {
    return this.page.evaluate(() => {
      const win = window as Window & {
        __CMS_MODE__?: string
        __CMS_CONFIG__?: Record<string, unknown>
      }

      return {
        mode: win.__CMS_MODE__ ?? null,
        config: win.__CMS_CONFIG__ ?? null,
      }
    })
  }

  async openNewPage() {
    await this.gotoAdmin()
    await this.waitForCollections()
    await this.page.getByRole("link", { name: /new page/i }).click()
  }

  private titleField() {
    return this.page.getByRole("textbox", { name: /^title$/i }).first()
  }

  private descriptionField() {
    return this.page.getByRole("textbox", { name: /description/i }).first()
  }

  private async bodyField() {
    const labeledEditor = this.page.getByRole("textbox", { name: /^body$/i })
    if ((await labeledEditor.count()) > 0) {
      return labeledEditor.first()
    }

    return this.page.locator("[role='textbox']").last()
  }

  async fillPageEntry(fields: { title?: string; description?: string; body?: string }) {
    if (fields.title !== undefined) {
      await this.titleField().fill(fields.title)
    }

    if (fields.description !== undefined) {
      await this.descriptionField().fill(fields.description)
    }

    if (fields.body !== undefined) {
      const bodyEditor = await this.bodyField()
      await bodyEditor.click()
      await this.page.keyboard.press("ControlOrMeta+A")
      await this.page.keyboard.press("Backspace")
      await this.page.keyboard.type(fields.body)
    }
  }

  async publishEntry() {
    await this.page.getByRole("button", { name: /published|publish/i }).click()
    await this.page
      .getByRole("menuitem", { name: /publish/i })
      .first()
      .click()
    await expect(this.page.getByText(/changes saved/i)).toBeVisible()
  }

  async openEntry(title: string) {
    await this.gotoAdmin()
    await this.waitForCollections()
    await this.page.getByRole("link", { name: title }).click()
  }

  async deleteCurrentEntry() {
    this.page.once("dialog", (dialog) => dialog.accept())
    await this.page.getByRole("button", { name: /delete entry/i }).click()
    await this.page.waitForURL(/#\/collections\/pages$/)
  }

  async verifyCloudinaryConfigPresent(): Promise<boolean> {
    const content = await this.page.content()
    return content.includes("cloudinary") || content.includes("media_library")
  }

  async verifyBackendConfig(): Promise<{
    name: string | null
    repo: string | null
    branch: string | null
  }> {
    const { config } = await this.getResolvedConfig()
    const backend = (config?.backend as Record<string, string> | undefined) ?? undefined

    return {
      name: backend?.name ?? null,
      repo: backend?.repo ?? null,
      branch: backend?.branch ?? null,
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
