import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const repoRoot = path.resolve(__dirname, "..")

export const TEMPLATE_PATHS = {
  minimal: path.join(repoRoot, "content", "minimal-page-template.md"),
  rich: path.join(repoRoot, "content", "atomic-rich-template.md"),
}

const USAGE = `Usage:
  npm run new -- "Page Title"
  npm run new -- "Page Title" --template=rich
  npm run new -- "Page Title" --slug=custom-slug

Options:
  --template=minimal|rich   Choose the source template. Default: minimal
  --slug=my-page            Override the generated content filename
`

export function slugifyTitle(input) {
  return String(input)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
}

export function stripFrontmatter(markdown) {
  return markdown.replace(/^---\n[\s\S]*?\n---\n*/, "")
}

export function buildPageContent({ title, body, date }) {
  const frontmatter = [
    "---",
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify("")}`,
    `date: ${date}`,
    "draft: true",
    "tags: []",
    "---",
    "",
    "",
  ].join("\n")

  return `${frontmatter}${body}`
}

export function parseCliArgs(args) {
  let template = "minimal"
  let slug
  const titleParts = []

  for (const arg of args) {
    if (arg === "--help" || arg === "-h") {
      return { help: true }
    }

    if (arg.startsWith("--template=")) {
      template = arg.split("=", 2)[1]
      continue
    }

    if (arg.startsWith("--slug=")) {
      slug = arg.split("=", 2)[1]
      continue
    }

    titleParts.push(arg)
  }

  const title = titleParts.join(" ").trim()
  return { help: false, template, slug, title }
}

export async function createPage({ title, template = "minimal", slug, cwd = repoRoot, date }) {
  if (!title) {
    throw new Error(`Missing page title.\n\n${USAGE}`)
  }

  if (!(template in TEMPLATE_PATHS)) {
    throw new Error(`Unknown template "${template}". Use "minimal" or "rich".`)
  }

  const safeSlug = slugifyTitle(slug || title)
  if (!safeSlug) {
    throw new Error("Could not derive a valid slug from that title. Pass --slug=custom-slug.")
  }

  const outputPath = path.join(cwd, "content", `${safeSlug}.md`)
  const templatePath = TEMPLATE_PATHS[template]

  try {
    await fs.access(outputPath)
    throw new Error(`Refusing to overwrite existing file: ${outputPath}`)
  } catch (error) {
    if (error?.code !== "ENOENT") {
      throw error
    }
  }

  const templateContent = await fs.readFile(templatePath, "utf8")
  const body = stripFrontmatter(templateContent)
  const isoDate = date ?? new Date().toISOString().slice(0, 10)
  const content = buildPageContent({ title, body, date: isoDate })

  await fs.mkdir(path.dirname(outputPath), { recursive: true })
  await fs.writeFile(outputPath, content, "utf8")

  return { outputPath, slug: safeSlug, template }
}

async function main() {
  const parsed = parseCliArgs(process.argv.slice(2))
  if (parsed.help) {
    console.log(USAGE)
    return
  }

  const result = await createPage(parsed)
  console.log(
    `Created ${path.relative(repoRoot, result.outputPath)} from the ${result.template} template.`,
  )
}

if (import.meta.url === new URL(process.argv[1], "file:").href) {
  main().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
