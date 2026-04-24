---
title: Quartz & Obsidian Deep Dive
description: How this site works, how to run it, and how the Obsidian integration functions.
---

# Quartz & Obsidian Deep Dive

This document explains the architecture of this Quartz v4 site, how to run it locally, and how the Obsidian Flavored Markdown (OFM) integration works.

---

## 1. How to Run the Project

There are three commands you need to know:

```bash
# Development server with hot reload
bun run dev

# One-time production build (outputs to public/)
bun run build

# Serve the built site locally
bun run quartz build --serve
```

What `bun run dev` actually does:

```bash
./quartz/bootstrap-cli.mjs build --serve
```

This:

1. **Cleans** the output directory
2. **Finds** all `.md` files in `content/`
3. **Parses** them through the transformer pipeline
4. **Emits** static HTML/JS/CSS to `public/`
5. **Serves** it on `http://localhost:8080`
6. **Watches** for file changes and rebuilds incrementally

If you edit `content/index.md` and save, you'll see the rebuild happen in ~100ms.

---

## 2. Quartz Architecture (Big Picture)

Quartz is a **static site generator** built on the **Unified/Remark** ecosystem. The build pipeline has 3 stages:

```
content/*.md  →  Parse  →  Transform  →  Emit  →  public/
     ↓              ↓          ↓         ↓
  Raw text    MD AST     HTML AST   Static files
```

### The Pipeline

**Stage 1: Parse** (`quartz/processors/parse.ts`)

- Reads each `.md` file
- Runs **text transforms** first (e.g., stripping Obsidian `%%comments%%`)
- Parses Markdown into an **MD AST** (Abstract Syntax Tree)
- Runs **markdown plugins** (wikilinks, tags, callouts, GFM, etc.)
- Converts MD AST → **HTML AST** via `remark-rehype`
- Runs **HTML plugins** (link rewriting, block references)

**Stage 2: Filter** (`quartz/processors/filter.ts`)

- Removes draft pages, applies any content filters

**Stage 3: Emit** (`quartz/processors/emit.ts`)

- Runs **emitters** that write files:
  - `ContentPage()` → writes each note as HTML
  - `FolderPage()` → writes folder index pages
  - `TagPage()` → writes tag listing pages
  - `ContentIndex()` → writes `contentIndex.json` (used by search + graph)
  - `Assets()` → copies images/videos
  - `Static()` → copies `quartz/static/`

### Components & Layout

Your page layout is defined in `quartz.layout.ts`:

```typescript
// Left sidebar
left: [
  Component.PageTitle(),      // "Stüssy Senik"
  Component.Search(),         // Full-text search
  Component.Darkmode(),       // Theme toggle
  Component.Explorer(),       // Folder tree
],

// Right sidebar
right: [
  Component.Graph(),          // Local graph view
  Component.TableOfContents(), // TOC
  Component.Backlinks(),      // "Pages that link here"
],
```

Each component is a **Preact** function that renders HTML during build time. Some also attach client-side scripts (like the graph, which runs in the browser).

---

## 3. How the Obsidian Part Works

Quartz's killer feature is that it speaks **Obsidian Flavored Markdown (OFM)** natively. This is handled by the `ObsidianFlavoredMarkdown` plugin in `quartz/plugins/transformers/ofm.ts`.

### Wikilinks `[[Like This]]`

In Obsidian, you link notes with double brackets. In standard Markdown you'd write:

```markdown
[Works](works.md)
```

In Obsidian/Quartz you write:

```markdown
[[works]] or [[works.md]] or [[works|my alias]]
```

**How it's parsed:**

1. The `wikilinkRegex` captures `[[page#header|alias]]` patterns
2. In the **text transform** stage, it normalizes them (escapes pipes inside tables, etc.)
3. In the **markdown plugin** stage, it converts them to actual `<a>` links:
   - `[[works]]` → `<a href="works">works</a>`
   - `[[works|Projects]]` → `<a href="works">Projects</a>`
   - `[[works#tools]]` → `<a href="works#tools">tools</a>`
4. Then `CrawlLinks` runs and rewrites all internal links to use the correct resolution strategy (`shortest` in your config)

**In your content:**

```markdown
From [AR face filters](works.md#ar-b-boy-filter) to [B2B SaaS platforms](cv.md#attendu)
```

This works because standard Markdown links are also supported. But you could rewrite it as:

```markdown
From [[works#ar-b-boy-filter|AR face filters]] to [[cv#attendu|B2B SaaS platforms]]
```

### Tags `#tag`

Obsidian tags are auto-detected:

```markdown
I work on #design-engineering and #computer-vision projects.
```

**How it works:**

1. The `tagRegex` finds `#tag-name` patterns
2. It adds the tag to the file's frontmatter metadata
3. It renders as a link to `/tags/tag-name`
4. The tag page (`TagPage` emitter) automatically lists all files with that tag

You can also declare tags in YAML frontmatter:

```yaml
---
tags: [design, engineering, cv]
---
```

### Graph View (Local + Global)

The graph is **not** a static image — it's a live **D3 force simulation** rendered with **Pixi.js** (WebGPU/WebGL).

**How the data is built:**

1. During build, `CrawlLinks` tracks every outgoing link from each page and stores it in `file.data.links`
2. `ContentIndex` emitter writes `static/contentIndex.json` containing:

   ```json
   {
     "works": {
       "title": "Works — Shipped Projects",
       "links": ["cv", "labs", "index"],
       "tags": ["portfolio", "projects"]
     }
   }
   ```

**How it renders in the browser:**

1. The client fetches `contentIndex.json`
2. Creates a D3 force simulation with:
   - `forceManyBody` (nodes repel each other)
   - `forceCenter` (gravity toward center)
   - `forceLink` (connected nodes attract)
   - `forceCollide` (prevent overlap)
3. **Pixi.js** renders the simulation at 60fps using the GPU
4. Nodes are sized by link count (`2 + sqrt(numLinks)`)
5. Colors come from CSS variables (`--secondary` for current page, `--tertiary` for visited, `--gray` for unvisited)

**Local graph** (right sidebar): shows only nodes 1 hop away from current page (`depth: 1`)

**Global graph** (fullscreen, press `G` or click the icon): shows all nodes (`depth: -1`)

### Backlinks

Backlinks are the inverse of links — "what pages link **to** this page?"

**How it works:**

1. After all files are parsed, `Backlinks` component filters `allFiles`:

   ```typescript
   const backlinkFiles = allFiles.filter((file) => file.links?.includes(slug))
   ```

2. It renders them as a list in the right sidebar

If `works.md` links to `cv.md`, then `cv.md`'s backlinks section shows `works.md`.

### Callouts

Obsidian callouts are blockquotes with special syntax:

```markdown
> [!info] Title here
> This is the content of the callout
```

**How it's parsed:**

1. `calloutRegex` matches `> [!type]` on the first line
2. It maps the type to an icon and color class: `note`, `info`, `warning`, `danger`, `tip`, etc.
3. The blockquote gets CSS classes: `callout info`
4. A title bar is injected with the icon
5. Optional folding: `> [!info]-` starts collapsed, `+` starts expanded

### Mermaid Diagrams

You can write diagrams inline:

````markdown
```mermaid
pie
    title Works by Category
    "Tool" : 5
    "AR/XR" : 2
```
````

**How it works:**

1. The `mermaid` plugin detects code blocks with `lang === "mermaid"`
2. It marks them with `class="mermaid"` and stores the raw text in `data-clipboard`
3. At runtime, `mermaidScript` loads the Mermaid library and renders the SVG
4. There's an expand button for full-screen viewing

### Embeds / Transclusions

Obsidian lets you embed another note inside a note:

```markdown
![[works]]           ← embed entire page
![[works#tools]]     ← embed specific section
![[works#^blockid]]  ← embed specific block
```

**How it works:**

1. The `!` prefix signals an embed
2. For page embeds: Quartz fetches the target page's HTML AST and inlines it
3. For header embeds: it finds the header and slices content until the next same-level header
4. For block embeds: it finds the element with `id="blockid"` and inlines it
5. A "link to original" footer is appended

### Block References `^blockid`

You can reference specific paragraphs:

```markdown
This is an important paragraph. ^key-insight

See the insight above: [[note#^key-insight]]
```

**How it works:**

1. `blockReferenceRegex` matches `^id` at the end of lines
2. It assigns the ID to the preceding HTML element
3. Transclusions can then target that block

---

## 4. SPA Navigation

Your config has `enableSPA: true`. This means:

1. First page load is a normal HTTP request for HTML
2. Subsequent clicks on internal links are intercepted by JavaScript
3. Quartz fetches just the new page's JSON content
4. It morphs the DOM using **micromorph** (a lightweight diffing library)
5. The graph, search, and other components update without a full page reload

This is why the graph feels instant — it's not re-rendering from scratch.

---

## 5. Content Authoring Workflow

### Option A: Write in Obsidian (Recommended)

1. Open the `content/` folder as a vault in Obsidian
2. Write notes with full Obsidian features:
   - `[[wikilinks]]`
   - `#tags`
   - `![[embeds]]`
   - `> [!callouts]`
   - Mermaid diagrams
   - Frontmatter YAML
3. Quartz ignores `.obsidian/` folder automatically
4. Run `bun run dev` to see changes live

### Option B: Write in Any Editor

Since it's just Markdown files, you can use VS Code, Vim, etc. The only "magic" is the Obsidian syntax, which is well-documented.

---

## 6. Customization Cheat Sheet

| What you want to change        | Where to look                                              |
| ------------------------------ | ---------------------------------------------------------- |
| Site title, fonts, colors      | `quartz.config.ts` → `configuration`                       |
| Page layout (sidebars, etc.)   | `quartz.layout.ts`                                         |
| Add/remove Obsidian features   | `quartz.config.ts` → `Plugin.ObsidianFlavoredMarkdown({…})` |
| Graph behavior                 | `quartz.config.ts` → `Component.Graph({ localGraph: {…} })` |
| Styling                        | `quartz/styles/` or component `.scss` files                |
| Content                        | `content/*.md`                                             |

---

## 7. Key Files to Understand

| File                                            | Purpose                        |
| ----------------------------------------------- | ------------------------------ |
| `quartz.config.ts`                              | Main configuration             |
| `quartz.layout.ts`                              | Component layout for pages     |
| `quartz/build.ts`                               | Build orchestration + watcher  |
| `quartz/processors/parse.ts`                    | Markdown → HTML pipeline       |
| `quartz/plugins/transformers/ofm.ts`            | **All Obsidian features**      |
| `quartz/plugins/transformers/links.ts`          | Link resolution and crawling   |
| `quartz/components/Graph.tsx`                   | Graph component shell          |
| `quartz/components/scripts/graph.inline.ts`     | **Graph rendering engine**     |
| `quartz/components/Backlinks.tsx`               | Backlinks logic                |
| `quartz/components/Explorer.tsx`                | Folder tree sidebar            |

---

## 8. The Genius of Quartz

Your `content/` folder **is** an Obsidian vault. You can open it in Obsidian, write naturally with all the linking and tagging features, and Quartz turns it into a fast static site with zero friction. The graph, backlinks, and search make it feel like a real knowledge graph — not just a blog.
