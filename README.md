# Stüssy Senik — Portfolio

> **Design Engineer · AI-Native Products · Computer Vision Researcher**
>
> A living proof surface. Not a portfolio — a working prototype you can verify.

**Live Site:** _(Deploy via Vercel — see [Deployment](#deployment))_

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
  - [Media & Assets](#media--assets)
  - [Chapters & Table of Contents](#chapters--table-of-contents)
- [Content Admin (/admin)](#content-admin-admin)
- [Configuration](#configuration)
- [Deployment](#deployment)
  - [Vercel / Netlify](#vercel--netlify)
  - [GitHub Pages](#github-pages)
- [Scripts Reference](#scripts-reference)
- [Tech Stack](#tech-stack)

---

## Why This Exists

This is not a template. It is a custom operating system for proving capability.

Most portfolios show _pictures_ of work. This portfolio shows _the work itself_ — live URLs, real interactions, real code. Every surface is evidence:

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

| Tool       | Version   |
| ---------- | --------- |
| Node.js    | >= 22     |
| npm        | >= 10.9.2 |
| _(or)_ bun | latest    |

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

For a faster boilerplate flow, run `npm run new -- "Page Title"` or `npm run new -- "Page Title" --template=rich`.

### Media & Assets

Images, videos, PDFs, and any other non-Markdown files placed in `content/` are copied to `public/` during the build. They keep their relative folder paths.

**Recommended workflow:**

- Create a `content/assets/` folder for images and videos
- Reference them in Markdown: `![alt text](/assets/photo.png)`
- Or use Obsidian-style embeds: `![[assets/photo.png]]`

**Supported rich content:**

- **Images**: PNG, JPG, GIF, SVG, WebP
- **Videos**: MP4, WebM (use HTML `<video>` tag for controls)
- **Math**: `$inline$` and `$$block$$` via KaTeX
- **Code**: Fenced blocks with language tags (Shiki highlighting)
- **Diagrams**: Mermaid (` ```mermaid `) and Graphviz
- **Embeds**: YouTube/Vimeo via standard Markdown links or iframe HTML

### Chapters & Table of Contents

Every page automatically generates a **Table of Contents** from its headings (H2, H3, etc.). This is already enabled in `quartz.config.ts` via `Plugin.TableOfContents()`.

In Obsidian or Decap, "chapters" are just Markdown headings:

```markdown
## Introduction

## Methodology

### Data Collection

### Training Pipeline

## Results
```

These render as a clickable, collapsible TOC sidebar on every page.

---

## Content Admin (/admin)

A lightweight **[Decap CMS](https://decapcms.org/)** admin panel is available at `/admin` for browser-based editing. This is ideal for quick fixes, mobile edits, or publishing from a device without Obsidian installed.

### How it works

1. Visit `https://quartz-portfolio-forever.vercel.app/admin`
2. Click **Login with GitHub**
3. Decap authenticates via a secure OAuth proxy (`/api/auth` → GitHub → `/api/callback`)
4. Edit existing pages or create new ones directly in `content/`
5. Save — Decap commits to GitHub, Vercel auto-redeploys

### First-time setup

You need a **GitHub OAuth App** (one per account, you don't need multiple):

1. Go to **GitHub Settings → Developer Settings → OAuth Apps → New**
2. **Application name**: `Stüssy Senik CMS`
3. **Homepage URL**: `https://quartz-portfolio-forever.vercel.app`
4. **Authorization callback URL**: `https://quartz-portfolio-forever.vercel.app/api/callback`
5. Save and copy the **Client ID** and **Client Secret**

Then add them to Vercel:

```bash
vercel env add GITHUB_OAUTH_CLIENT_ID production
# Paste: Ov23liRME0uxIoTGUF76 (or your new one)

vercel env add GITHUB_OAUTH_CLIENT_SECRET production
# Paste your Client Secret
```

Optional, but recommended so the server and CMS stay pinned to the same canonical origin:

```bash
vercel env add CMS_SITE_URL production
# Paste: https://quartz-portfolio-forever.vercel.app

vercel env add GITHUB_OAUTH_CALLBACK_URL production
# Paste: https://quartz-portfolio-forever.vercel.app/api/callback
```

> **Note:** `GITHUB_OAUTH_CLIENT_SECRET` never leaves the server. It is only used by the `/api/callback` edge function to exchange the GitHub code for an access token.
>
> **Important:** the GitHub OAuth app must whitelist the exact callback URL. Localhost, preview deployments, and alternate domains will be rejected unless you add matching callback URLs in GitHub or keep the CMS pinned to the canonical production URL above.

### Cloudinary Image Hosting (Recommended)

By default, Decap saves uploaded images to `content/assets/` in the Git repo. For automatic optimization (WebP, responsive sizes, transforms), Cloudinary is configured as the media backend.

**What you need:**

1. A [Cloudinary](https://cloudinary.com/) account (free tier is plenty)
2. Your **Cloud name** — found in your Cloudinary dashboard top-right
3. Your **API Key** — already added (`396441579111621`)
4. Your **API Secret** — found in your Cloudinary dashboard under Settings → API Keys

**Add to Vercel:**

```bash
vercel env add CLOUDINARY_CLOUD_NAME production
# e.g., stussysenik

vercel env add CLOUDINARY_API_SECRET production
# Paste your API Secret from Cloudinary dashboard
```

> `CLOUDINARY_API_KEY` is already set. The secret stays server-side; only the cloud name and key are exposed to the Decap client.

**How it works:**

- `/api/cloudinary-config` reads `CLOUDINARY_CLOUD_NAME` and `CLOUDINARY_API_KEY` from env vars and serves them to the Decap admin panel
- The Decap media library widget opens Cloudinary's UI for drag-and-drop uploads
- Uploaded images are stored on Cloudinary's CDN and referenced in Markdown as full URLs
- Automatic `q_auto,f_auto` transformations serve the optimal format for each device

**Fallback:** If Cloudinary env vars are missing, Decap falls back to repo-hosted assets (`content/assets/`).

### Comparison: Obsidian vs Decap

| Task                                       | Best Tool            | Why                                            |
| ------------------------------------------ | -------------------- | ---------------------------------------------- |
| Drafting long-form content, math, diagrams | **Obsidian Desktop** | Live preview, wikilinks, drag-and-drop media   |
| Quick typo fix on phone                    | **Decap** (`/admin`) | Works in any browser, no install               |
| Adding images/videos                       | **Obsidian Desktop** | Drag-and-drop, auto-renames, folder management |
| Emergency publish on the go                | **Decap** (`/admin`) | Native mobile browser support                  |
| Full graph/backlink view while writing     | **Obsidian**         | Native graph UI, backlinks pane                |

Many users keep both workflows: Obsidian for deep authoring, Decap for quick edits.

---

## Configuration

| File               | Purpose                                                          |
| ------------------ | ---------------------------------------------------------------- |
| `quartz.config.ts` | Site metadata, theme (colors, fonts), analytics, plugin pipeline |
| `quartz.layout.ts` | Which UI components appear on pages and where                    |

**Key config fields in `quartz.config.ts`:**

- `pageTitle` — Site title
- `baseUrl` — Domain for absolute URLs (`quartz-portfolio-forever.vercel.app`)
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

| Script   | Command                                            | Description                      |
| -------- | -------------------------------------------------- | -------------------------------- |
| `dev`    | `./quartz/bootstrap-cli.mjs build --serve`         | Build and serve with live reload |
| `build`  | `./quartz/bootstrap-cli.mjs build`                 | One-time production build        |
| `docs`   | `./quartz/bootstrap-cli.mjs build --serve -d docs` | Build docs folder                |
| `check`  | `tsc --noEmit && npx prettier . --check`           | Type check and format check      |
| `format` | `npx prettier . --write`                           | Auto-format code                 |
| `test`   | `tsx --test`                                       | Run tests                        |

---

## Tech Stack

| Layer       | Technology                         |
| ----------- | ---------------------------------- |
| Framework   | Quartz v4 (custom SSG)             |
| Language    | TypeScript                         |
| Styling     | SCSS + CSS variables               |
| Components  | Preact                             |
| Bundler     | esbuild                            |
| Search      | Flexsearch                         |
| Diagrams    | Mermaid (client-rendered)          |
| Math        | KaTeX                              |
| CMS         | Decap CMS (GitHub backend)         |
| Auth        | GitHub OAuth (custom Vercel proxy) |
| Package Mgr | npm / bun                          |

---

_Built with [Quartz v4](https://quartz.jzhao.xyz). Designed as proof, not theater._
