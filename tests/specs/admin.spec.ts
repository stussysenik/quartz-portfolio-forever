import { expect, test } from '@playwright/test'
import fs from 'fs/promises'
import path from 'path'
import { AdminPage } from '../pom/AdminPage'
import { SitePage } from '../pom/SitePage'
import { buildSite } from '../utils/server'

test.describe('Decap CMS Admin Panel', () => {
  const adminOrigin = 'http://127.0.0.1:8780'
  const cmsProxyUrl = 'http://127.0.0.1:8781/api/v1'
  const tempSlug = 'cms-playwright-crud'
  const tempFile = path.join(process.cwd(), 'content', `${tempSlug}.md`)
  const draftJourneySlug = 'cms-draft-journey'
  const draftJourneyFile = path.join(process.cwd(), 'content', `${draftJourneySlug}.md`)

  test.beforeEach(async () => {
    await fs.rm(tempFile, { force: true })
    await fs.rm(draftJourneyFile, { force: true })
  })

  test.afterEach(async () => {
    await fs.rm(tempFile, { force: true })
    await fs.rm(draftJourneyFile, { force: true })
  })

  test('admin page loads Decap CMS script', async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.gotoAdmin()

    const isLoaded = await admin.isLoaded()
    expect(isLoaded).toBe(true)

    const hasDecap = await page.locator("script[src*='decap-cms']").count()
    expect(hasDecap).toBeGreaterThan(0)
  })

  test('admin has correct backend config', async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.gotoAdmin()

    const config = await admin.verifyBackendConfig()
    expect(config.name).toBe('github')
    expect(config.repo).toBe('stussysenik/quartz-portfolio-forever')
    expect(config.branch).toBe('v4')
  })

  test('admin switches to local backend on localhost', async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.gotoAdmin()

    const resolved = await admin.getResolvedConfig()
    expect(resolved.mode).toBe('local')
    expect(resolved.config?.local_backend).toEqual({ url: cmsProxyUrl })
    expect(resolved.config?.publish_mode).toBe('simple')
    expect(resolved.config?.load_config_file).toBe(false)
  })

  test('admin points to correct base URL', async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.gotoAdmin()

    const resolved = await admin.getResolvedConfig()
    const content = await page.content()
    expect(content).toContain(
      'var canonicalSiteUrl = "https://quartz-portfolio-forever.vercel.app"',
    )
    expect(resolved.config?.site_url).toBe(adminOrigin)
  })

  test('admin has media library config', async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.gotoAdmin()

    const hasMediaConfig = await admin.verifyCloudinaryConfigPresent()
    expect(hasMediaConfig).toBe(true)
  })

  test('auth endpoint is configured', async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.gotoAdmin()

    const authEndpoint = await admin.getAuthEndpointUrl()
    expect(authEndpoint).toBe('/api/auth')
  })

  test('collections include pages', async ({ page }) => {
    const admin = new AdminPage(page)
    await admin.gotoAdmin()

    const content = await page.content()
    expect(content).toContain('pages')
    expect(content).toContain('content')
    expect(content).toContain('title')
  })

  test('existing entries render a live preview', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Preview layout validation is desktop-only')

    const admin = new AdminPage(page)
    await admin.openEntry('Minimal Page Template')

    await expect(page.getByRole('button', { name: /toggle preview/i })).toBeVisible()
    const preview = page.frameLocator('iframe')
    await expect(preview.getByRole('heading', { name: 'Minimal Page Template' })).toBeVisible()
    await expect(preview.getByText('The smallest useful Quartz page template.')).toBeVisible()
    await expect(preview.locator('text=/\\[\\[/')).toHaveCount(0)
    await expect(preview.getByRole('link', { name: 'Internal note' })).toBeVisible()
  })

  test('rich entries render transformed Quartz links in preview', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Preview layout validation is desktop-only')

    const admin = new AdminPage(page)
    await admin.openEntry('Atomic Rich Template')

    const preview = page.frameLocator('iframe')
    await expect(preview.getByRole('heading', { name: 'Atomic Rich Template' })).toBeVisible()
    await expect(preview.locator('text=/\\[\\[/')).toHaveCount(0)
    await expect(preview.getByRole('link', { name: 'related-note' })).toBeVisible()
    await expect(preview.getByRole('link', { name: 'Jump to a section' })).toBeVisible()
    await expect(preview.getByRole('link', { name: 'works' }).first()).toBeVisible()
    await expect(preview.getByRole('img', { name: 'assets/your-image.png' })).toBeVisible()
  })

  test('supports page CRUD with automatic metadata stamping', async ({ page, isMobile }) => {
    test.skip(isMobile, 'CRUD validation runs against the desktop editor')

    const admin = new AdminPage(page)
    const initialBody = 'Created by the browser test.'
    const updatedBody = 'Updated by the browser test.'

    await admin.openNewPage()
    await admin.fillPageEntry({
      title: 'CMS Playwright CRUD',
      description: 'Temporary entry used to validate Decap CRUD.',
      body: initialBody,
    })

    const preview = page.frameLocator('iframe')
    await expect(preview.getByRole('heading', { name: 'CMS Playwright CRUD' })).toBeVisible()
    await expect(preview.getByText('Created by the browser test.')).toBeVisible()

    await admin.publishEntry()

    const createdFile = await fs.readFile(tempFile, 'utf8')
    expect(createdFile).toContain('title: CMS Playwright CRUD')
    expect(createdFile).toContain('updated:')
    expect(createdFile).toContain('revision: 1')
    expect(createdFile).toContain('Created by the browser test.')

    await buildSite()
    const publicPage = await page.context().newPage()
    await publicPage.goto(`${adminOrigin}/${tempSlug}.html`)
    await expect(publicPage.getByRole('heading', { name: 'CMS Playwright CRUD' })).toBeVisible()
    await expect(publicPage.getByText('Created by the browser test.')).toBeVisible()
    await expect(publicPage.locator('text=/\\[\\[/')).toHaveCount(0)
    await publicPage.close()

    await admin.fillPageEntry({
      description: 'Temporary entry updated by the CRUD validation.',
      body: updatedBody,
    })
    await admin.publishEntry()

    const updatedFile = await fs.readFile(tempFile, 'utf8')
    expect(updatedFile).toContain('Temporary entry updated by the CRUD validation.')
    expect(updatedFile).toContain('revision: 2')
    expect(updatedFile).toContain('Updated by the browser test.')

    await buildSite()
    const updatedPublicPage = await page.context().newPage()
    await updatedPublicPage.goto(`${adminOrigin}/${tempSlug}.html`)
    await expect(updatedPublicPage.getByText('Updated by the browser test.')).toBeVisible()
    await updatedPublicPage.close()

    await admin.deleteCurrentEntry()
    await expect(
      fs
        .access(tempFile)
        .then(() => false)
        .catch(() => true),
    ).resolves.toBe(true)

    await buildSite()
    const deletedPublicPage = await page.context().newPage()
    await deletedPublicPage.goto(`${adminOrigin}/${tempSlug}.html`)
    await expect(deletedPublicPage).toHaveTitle(/Not Found|Error response|404/i)
    await deletedPublicPage.close()
  })

  test('draft entries stay hidden until published, then appear in admin filters and explorer navigation', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Draft and explorer verification runs against the desktop editor')

    const admin = new AdminPage(page)
    const publicPage = await page.context().newPage()
    const publicSite = new SitePage(publicPage)
    const title = 'CMS Draft Journey'

    await admin.openNewPage()
    await admin.fillPageEntry({
      title,
      description: 'Verifies the draft-to-published user journey.',
      body: 'This entry starts as a draft.',
    })
    await admin.setDraftState(true)
    await admin.publishEntry()

    const draftFile = await fs.readFile(draftJourneyFile, 'utf8')
    expect(draftFile).toContain('draft: true')

    await admin.gotoAdmin()
    await admin.searchCollection(title)
    await expect(page.getByRole('link', { name: title, exact: true })).toBeVisible()

    await admin.gotoAdmin()
    await admin.filterByState('Drafts')
    await expect(page.getByRole('link', { name: title, exact: true })).toBeVisible()

    await buildSite()
    await publicSite.navigateTo(draftJourneySlug)
    await expect(publicPage).toHaveTitle(/Not Found|Error response|404/i)

    await publicSite.navigateTo('')
    await publicSite.expectExplorerLinkMissing(title)

    await admin.openEntry(title)
    await admin.setDraftState(false)
    await admin.fillPageEntry({
      body: 'This entry is now published and should be visible in the public explorer.',
    })
    await admin.publishEntry()

    const publishedFile = await fs.readFile(draftJourneyFile, 'utf8')
    expect(publishedFile).toContain('draft: false')

    await admin.gotoAdmin()
    await admin.filterByState('Published')
    await admin.searchCollection(title)
    await expect(page.getByRole('link', { name: title, exact: true })).toBeVisible()

    await buildSite()
    await publicSite.navigateTo(draftJourneySlug)
    await expect(publicPage.getByRole('heading', { name: title })).toBeVisible()
    await expect(publicPage.getByText('now published and should be visible')).toBeVisible()

    await publicSite.navigateTo('')
    await publicSite.expectExplorerLink(title)

    await publicPage.close()
  })
})
