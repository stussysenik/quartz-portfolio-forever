import type { QuartzConfig } from './quartz/cfg'
import * as Plugin from './quartz/plugins'

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: 'Stüssy Senik',
    pageTitleSuffix: ' · Design Engineer & CV Researcher',
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: 'plausible',
    },
    locale: 'en-US',
    baseUrl: 'quartz-portfolio-forever.vercel.app',
    ignorePatterns: ['private', 'templates', '.obsidian'],
    defaultDateType: 'modified',
    theme: {
      fontOrigin: 'googleFonts',
      cdnCaching: true,
      typography: {
        header: 'IBM Plex Sans',
        body: 'IBM Plex Sans',
        code: 'IBM Plex Mono',
      },
      colors: {
        lightMode: {
          light: '#f7f6f1',
          lightgray: '#dfddd4',
          gray: '#6f6a5f',
          darkgray: '#27231d',
          dark: '#111111',
          secondary: '#111111',
          tertiary: '#4a4a42',
          highlight: 'rgba(204, 255, 0, 0.2)',
          textHighlight: 'rgba(204, 255, 0, 0.4)',
        },
        darkMode: {
          light: '#10100f',
          lightgray: '#242320',
          gray: '#908b80',
          darkgray: '#f1eee6',
          dark: '#fbfaf6',
          secondary: '#fbfaf6',
          tertiary: '#d8d3c7',
          highlight: 'rgba(204, 255, 0, 0.25)',
          textHighlight: 'rgba(204, 255, 0, 0.45)',
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ['frontmatter', 'git', 'filesystem'],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: 'github-light',
          dark: 'github-dark',
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: 'shortest' }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: 'katex' }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.TemporalIndex(),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
