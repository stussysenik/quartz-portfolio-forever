# Stüssy Senik — Portfolio

> **Design Engineer · AI-Native Products · Computer Vision Researcher**
>
> A living proof surface. Not a portfolio — a working prototype you can verify.

**Live Site:** *(Deploy via Vercel — see [Deployment](#deployment))*

---

## Table of Contents

- [Why This Exists](#why-this-exists)
- [How It Works](#how-it-works)
- [Quick Start](#quick-start)
  - [Prerequisites](#prerequisites)
  - [Install](#install)
  - [Run](#run)
  - [Build](#build)
- [Project Structure](#project-structure)
- [Content](#content)
- [Configuration](#configuration)
- [Deployment](#deployment)
  - [GitHub Pages](#github-pages)
  - [Vercel / Netlify](#vercel--netlify)
- [Scripts Reference](#scripts-reference)
- [Tech Stack](#tech-stack)

---

## Why This Exists

This is not a template. It is a custom operating system for proving capability.

Most portfolios show *pictures* of work. This portfolio shows *the work itself* — live URLs, real interactions, real code. Every surface is evidence:

- **`/works`** — 12+ shipped projects with live links
- **`/cv`** — Role history with outcomes, not responsibilities
- **`/labs`** — WebGPU/WASM/Computer Vision experiments
- **`/computer-vision`** — Deep-dive into CV trajectory and pipeline
- **`/process`** — How the work gets done (Problem → Constraint → Metric)

The site is built on [Quartz v4](https://quartz.jzhao.xyz), a fast, batteries-included static-site generator that transforms Markdown into fully functional websites with SPA navigation, full-text search, graph views, and backlinks.

---

## How It Works

Quartz reads Markdown files from `content/`, processes them through a plugin-based pipeline, and emits a static website to `public/`.

**Build Pipeline:**
1. **Transpile** — `esbuild` bundles the build config
2. **Parse** — Discovers all Markdown files in `content/`
3. **Transform** — Runs through plugins (frontmatter, syntax highlighting, wikilinks, LaTeX, Mermaid diagrams)
4. **Filter** — Excludes drafts and ignored patterns
5. **Emit** — Writes HTML, RSS, sitemap, static assets, and OG images to `public/`

**Hot Reload (dev mode):**
- HTTP server hosts `public/`
- WebSocket server pushes refresh notifications
- File watchers auto-rebuild on changes to `.md`, `.ts`, `.tsx`, `.scss`

---

## Quick Start

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | >= 22 |
| npm | >= 10.9.2 |
| *(or)* bun | latest |

> `.npmrc` enforces `engine-strict=true`. Incompatible versions will fail to install.

### Install

```bash
# Using npm
npm install

# Using bun
bun install
```

### Run

```bash
# Start dev server with live reload (port 8080)
npm run dev

# Or with bun
bun run dev
```

**Dev server features:**
- Live reload on file changes
- SPA-style client-side navigation
- Full-text search and graph view
- Automatic rebuild on content/config changes

### Build

```bash
# Production build (outputs to public/)
npm run build

# Or with bun
bun run build
```

---

## Project Structure

```
├── content/                    # Markdown content (your digital garden)
│   ├── index.md               # Homepage
│   ├── cv.md                  # Experience & education
│   ├── works.md               # Project showcase
│   ├── labs.md                # WebGPU/WASM experiments
│   ├── computer-vision.md     # CV research deep-dive
│   └── process.md             # Design methodology
├── quartz/                     # Quartz framework code
│   ├── bootstrap-cli.mjs      # CLI entry point
│   ├── build.ts               # Build orchestration
│   ├── components/            # UI components (search, graph, TOC)
│   ├── plugins/               # Transformer, filter, emitter plugins
│   ├── static/                # Static assets
│   └── styles/                # SCSS stylesheets
├── quartz.config.ts            # Site configuration (title, theme, plugins)
├── quartz.layout.ts            # Page layout configuration
├── package.json
└── tsconfig.json
```

---

## Content

All content lives in `content/` as Markdown files with YAML frontmatter.

```markdown
---
title: Page Title
description: Short description for SEO/OG tags
---

# Heading

Your content here. Supports:
- **Obsidian wikilinks**: `[[cv]]`, `[[works#project-name]]`
- **Mermaid diagrams**: code blocks with `mermaid` language
- **LaTeX math**: `$inline$` and `$$block$$`
- **Syntax highlighting**: fenced code blocks
- **Callouts**: `> [!info]` style blocks
```

To add a new page, create a new `.md` file in `content/`. Quartz will automatically pick it up on the next build.

---

## Configuration

| File | Purpose |
|------|---------|
| `quartz.config.ts` | Site metadata, theme (colors, fonts), analytics, plugin pipeline |
| `quartz.layout.ts` | Which UI components appear on pages and where |

**Key config fields in `quartz.config.ts`:**
- `pageTitle` — Site title
- `baseUrl` — Domain for absolute URLs (`stussysenik.com`)
- `theme.colors` — Light/dark mode color palette
- `theme.typography` — Font families
- `plugins.transformers` — Content processing plugins
- `plugins.emitters` — Output generation plugins

---

## Deployment

### Vercel (Recommended)

This repo includes `vercel.json` with the correct build settings.

```bash
# Install Vercel CLI if you haven't
npm i -g vercel

# Login (one-time)
vercel login

# Deploy
vercel --prod
```

**Build settings (already configured in `vercel.json`):**
- Build command: `npm run build`
- Output directory: `public`

### Netlify

1. Connect your GitHub repo to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `public`
4. Deploy

### GitHub Pages

> **Note:** GitHub Pages requires a Pro plan for private repositories. If your repo is public, you can enable Pages in **Settings → Pages** and use the included GitHub Actions workflow (`.github/workflows/deploy.yml`).

---

## Scripts Reference

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `./quartz/bootstrap-cli.mjs build --serve` | Build and serve with live reload |
| `build` | `./quartz/bootstrap-cli.mjs build` | One-time production build |
| `docs` | `./quartz/bootstrap-cli.mjs build --serve -d docs` | Build docs folder |
| `check` | `tsc --noEmit && npx prettier . --check` | Type check and format check |
| `format` | `npx prettier . --write` | Auto-format code |
| `test` | `tsx --test` | Run tests |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Quartz v4 (custom SSG) |
| Language | TypeScript |
| Styling | SCSS + CSS variables |
| Components | Preact |
| Bundler | esbuild |
| Search | Flexsearch |
| Diagrams | Mermaid (client-rendered) |
| Math | KaTeX |
| Package Mgr | npm / bun |

---

*Built with [Quartz v4](https://quartz.jzhao.xyz). Designed as proof, not theater.*
