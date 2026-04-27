export const TEMPLATE_PATHS: Record<string, string>

export function slugifyTitle(input: string): string

export function stripFrontmatter(markdown: string): string

export function buildPageContent(input: { title: string; body: string; date: string }): string

export function parseCliArgs(args: string[]): {
  help: boolean
  template?: string
  slug?: string
  title?: string
}

export function createPage(input: {
  title: string
  template?: string
  slug?: string
  cwd?: string
  date?: string
}): Promise<{ outputPath: string; slug: string; template: string }>
