import { test, expect } from "@playwright/test"
import { SitePage } from "../pom/SitePage"

test.describe("Runtime quality", () => {
  test("reader mode remains accessible when the click lands on the SVG icon", async ({ page }) => {
    const site = new SitePage(page)
    await site.navigateTo("")

    const readerModeButton = page.locator(".readermode").first()
    const readerModeIcon = readerModeButton.locator(".readerIcon")

    await expect(readerModeButton).toHaveAttribute("aria-pressed", "false")
    await expect(page.locator("html")).toHaveAttribute("reader-mode", "off")

    await readerModeIcon.click()
    await expect(readerModeButton).toHaveAttribute("aria-pressed", "true")
    await expect(page.locator("html")).toHaveAttribute("reader-mode", "on")

    await readerModeButton.click()
    await expect(readerModeButton).toHaveAttribute("aria-pressed", "false")
    await expect(page.locator("html")).toHaveAttribute("reader-mode", "off")
  })

  test("atomic rich template loads without placeholder asset failures or localhost console spam", async ({
    page,
  }) => {
    const site = new SitePage(page)
    const consoleMessages: string[] = []
    const failedResponses: string[] = []

    page.on("console", (message) => {
      if (message.type() === "warning" || message.type() === "error") {
        consoleMessages.push(message.text())
      }
    })

    page.on("response", (response) => {
      if (response.status() >= 400) {
        failedResponses.push(`${response.status()} ${response.url()}`)
      }
    })

    await site.navigateTo("atomic-rich-template")

    await expect(page.getByRole("img", { name: "assets/your-image.png" })).toBeVisible()
    await expect(page.locator("iframe[title='Embedded demo placeholder']")).toBeVisible()
    await expect(page.locator("iframe")).toHaveAttribute("src", /embedded-demo/)

    expect(consoleMessages).not.toContain("Ignoring Event: localhost")
    expect(consoleMessages).not.toContain("No available adapters.")
    expect(failedResponses).toEqual([])
  })
})
