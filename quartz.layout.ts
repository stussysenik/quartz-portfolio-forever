import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { FileTrieNode } from "./quartz/util/fileTrie"

const portfolioSurfaceSlugs = new Set([
  "index",
  "works",
  "cv",
  "labs",
  "process",
  "computer-vision",
])

const tableOfContentsSlugs = new Set(["works", "cv", "labs", "process", "computer-vision"])

const isPortfolioSurface = (slug?: string) => Boolean(slug && portfolioSurfaceSlugs.has(slug))

const shouldShowPortfolioShell = (page: { fileData: { slug?: string } }) =>
  isPortfolioSurface(page.fileData.slug)

const shouldShowArchiveShell = (page: { fileData: { slug?: string } }) =>
  !isPortfolioSurface(page.fileData.slug)

const shouldShowPortfolioToc = (page: { fileData: { slug?: string } }) =>
  Boolean(page.fileData.slug && tableOfContentsSlugs.has(page.fileData.slug))

const curatedArchiveFilter = (node: FileTrieNode) => {
  const hiddenSegments = new Set([
    "tags",
    "Clippings",
    "Excalidraw",
    "Test",
    "tldraw",
    "Untitled",
    "Untitled-Kanban",
    "test",
    "mobile-brainstorm",
    "minimal-page-template",
    "atomic-rich-template",
  ])

  if (hiddenSegments.has(node.slugSegment)) {
    return false
  }

  return !/^\d{2}-\d{2}-\d{4}$|^\d{4}-\d{2}-\d{2}$/.test(node.slugSegment)
}

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      Works: "/works",
      CV: "/cv",
      GitHub: "https://github.com/stussysenik",
      LinkedIn: "https://www.linkedin.com/in/mxzou",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.LustreShell({ kind: "note" }),
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.ConditionalRender({
      component: Component.PortfolioNav(),
      condition: shouldShowPortfolioShell,
    }),
    Component.ConditionalRender({
      component: Component.Explorer({
        title: "Archive",
        folderDefaultState: "collapsed",
        filterFn: curatedArchiveFilter,
      }),
      condition: shouldShowPortfolioShell,
    }),
    Component.ConditionalRender({
      component: Component.Explorer(),
      condition: shouldShowArchiveShell,
    }),
    Component.ConditionalRender({
      component: Component.TemporalExplorer({ title: "Activity" }),
      condition: shouldShowArchiveShell,
    }),
  ],
  right: [
    Component.ConditionalRender({
      component: Component.DesktopOnly(Component.TableOfContents()),
      condition: shouldShowPortfolioToc,
    }),
    Component.ConditionalRender({
      component: Component.Graph(),
      condition: shouldShowArchiveShell,
    }),
    Component.ConditionalRender({
      component: Component.Backlinks(),
      condition: shouldShowArchiveShell,
    }),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    Component.LustreShell({ kind: "index" }),
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer(),
    Component.TemporalExplorer(),
  ],
  right: [],
}
