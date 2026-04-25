import { test, expect } from "@playwright/test"
import { AdminPage } from "../pom/AdminPage"

test.describe("Decap CMS Admin Panel", () => {
  test("admin page loads Decap CMS script", async ({ page }) => {
    const admin = new AdminPage(page)
    // Locally served from /static/admin/index.html (Vercel rewrite maps /admin to this)
    await admin.goto("/static/admin/index.html")
    
    const isLoaded = await admin.isLoaded()
    expect(isLoaded).toBe(true)
    
    const hasDecap = await page.locator("script[src*='decap-cms']").count()
    expect(hasDecap).toBeGreaterThan(0)
  })

  test("admin has correct backend config", async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.goto("/static/admin/index.html")
    
    const config = await admin.verifyBackendConfig()
    expect(config.name).toBe("github")
    expect(config.repo).toBe("stussysenik/quartz-portfolio-forever")
    expect(config.branch).toBe("v4")
  })

  test("admin points to correct base URL", async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.goto("/static/admin/index.html")
    
    const content = await page.content()
    expect(content).toContain('var canonicalSiteUrl = "https://quartz-portfolio-forever.vercel.app"')
    expect(content).toContain("var siteUrl = isLocalhost ? window.location.origin : canonicalSiteUrl;")
  })

  test("admin has media library config", async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.goto("/static/admin/index.html")
    
    const hasMediaConfig = await admin.verifyCloudinaryConfigPresent()
    expect(hasMediaConfig).toBe(true)
  })

  test("auth endpoint is configured", async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.goto("/static/admin/index.html")
    
    const authEndpoint = await admin.getAuthEndpointUrl()
    expect(authEndpoint).toBe("/api/auth")
  })

  test("collections include pages", async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.goto("/static/admin/index.html")
    
    const content = await page.content()
    expect(content).toContain("pages")
    expect(content).toContain("content")
    expect(content).toContain("title")
  })
})
