# Quartz 4

> A fast, batteries-included static-site generator that transforms Markdown content into fully functional websites. Built for publishing personal notes, documentation, and digital gardens.

---

## Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Main Entry Points](#main-entry-points)
  - [Configuration](#configuration)
  - [Content](#content)
  - [CLI Bootstrap](#cli-bootstrap)
- [How to Run](#how-to-run)
  - [Development (with live reload)](#development-with-live-reload)
  - [Production Build](#production-build)
  - [Other CLI Commands](#other-cli-commands)
- [Intended Behavior](#intended-behavior)
  - [Build Pipeline](#build-pipeline)
  - [Hot Reload](#hot-reload)
  - [Output](#output)
- [Customization](#customization)
- [Project Structure](#project-structure)

---

## Overview

This repository is a Quartz v4 installation. It reads Markdown files from a `content/` directory, processes them through a plugin-based pipeline (frontmatter, syntax highlighting, LaTeX, Obsidian-style links, etc.), and emits a static website to `public/`.

**Key traits:**
- Single-page app (SPA) feel with client-side navigation (`enableSPA: true`)
- Popover link previews
- Full-text search, graph view, backlinks, and table of contents
- Obsidian-flavored Markdown support (wikilinks, callouts, embeds)
- Git-aware `created`/`modified` dates

---

## Prerequisites

| Requirement | Version |
|-------------|---------|
| Node.js     | >= 22   |
| npm         | >= 10.9.2 |

> Ensure your environment matches these versions before installing.

---

## Installation

Install all dependencies with:

```bash
npm install
```

> `.npmrc` enforces `engine-strict=true`, so installs will fail if your Node/npm versions are incompatible.

---

## Main Entry Points

### Configuration

| File | Purpose |
|------|---------|
| `quartz.config.ts` | **Primary configuration.** Controls site metadata, theme (colors, fonts), analytics, ignored patterns, and the plugin pipeline (transformers, filters, emitters). |
| `quartz.layout.ts` | **Layout configuration.** Defines which UI components appear on pages (search, graph, TOC, breadcrumbs, etc.) and their positions. |

### Content

| Path | Purpose |
|------|---------|
| `content/` | **Source Markdown files.** This is where you write your notes/pages. Treat it as your digital garden root. Defaults to `content/` but can be overridden with `-d`. |

### CLI Bootstrap

| File | Purpose |
|------|---------|
| `quartz/bootstrap-cli.mjs` | **CLI entry point.** Delegates to handlers in `quartz/cli/handlers.js`. You typically invoke it via `npx quartz <cmd>`. |

---

## How to Run

### Development (with live reload)

Preview your site locally and rebuild automatically on changes:

```bash
npx quartz build --serve
```

- **Default port:** `8080`
- **WebSocket port (hot reload):** `3001`
- **Default content dir:** `content/`
- **Default output dir:** `public/`

Options:

```bash
npx quartz build --serve --port 3000          # Custom port
npx quartz build --serve -d ./my-notes        # Custom content directory
npx quartz build --serve --watch              # Watch mode without serving
```

### Production Build

Generate the static site once without a dev server:

```bash
npx quartz build
```

Output is written to `public/` (or `-o <dir>`).

### Other CLI Commands

| Command | Description |
|---------|-------------|
| `npx quartz create` | Initialize or re-initialize the `content/` folder (empty, copy, or symlink). Also sets link resolution strategy. |
| `npx quartz update` | Pull the latest upstream Quartz updates and reinstall dependencies. |
| `npx quartz sync` | Commit, pull, and push content changes to your remote repository. |
| `npx quartz restore` | Restore your content folder from Quartz's internal cache. |

---

## Intended Behavior

### Build Pipeline

1. **Transpile:** `quartz/bootstrap-cli.mjs` uses `esbuild` to bundle `quartz/build.ts` into a cached build module.
2. **Parse:** The build module discovers all Markdown files in `content/`.
3. **Transform:** Each file runs through the configured **transformer plugins** (e.g., frontmatter parsing, syntax highlighting, wikilink resolution, LaTeX rendering).
4. **Filter:** **Filter plugins** exclude pages (e.g., drafts).
5. **Emit:** **Emitter plugins** write pages to disk (HTML, RSS, sitemap, static assets, OG images).

### Hot Reload

When using `--serve`:
- A local HTTP server hosts the `public/` directory.
- A WebSocket server notifies the browser to refresh after each rebuild.
- File watchers monitor `.ts`, `.tsx`, `.scss`, `package.json`, and `quartz/static/**/*` for changes and trigger hard rebuilds automatically.

### Output

After `npx quartz build`, the `public/` directory contains:

- Static HTML pages mirroring your content structure.
- Precompiled JavaScript and CSS bundles.
- Full-text search index.
- RSS feed and sitemap.
- Generated Open Graph images (if `CustomOgImages` is enabled).

---

## Customization

- **Site identity:** Edit `pageTitle`, `baseUrl`, and `analytics` in `quartz.config.ts`.
- **Theme:** Adjust `theme.colors` and `theme.typography` in `quartz.config.ts`.
- **Layout:** Add, remove, or reorder components in `quartz.layout.ts`.
- **Plugins:** Enable/disable or configure plugins in the `plugins` object inside `quartz.config.ts`.

---

## Project Structure

```
├── content/               # Your Markdown content
├── quartz/
│   ├── bootstrap-cli.mjs  # CLI entry point
│   ├── build.ts           # Build orchestration
│   ├── cfg.ts             # Config types
│   ├── cli/               # CLI argument parsing & handlers
│   ├── components/        # UI components (search, graph, TOC, etc.)
│   ├── plugins/           # Transformer, filter, and emitter plugins
│   ├── processors/        # Markdown/AST processing utilities
│   ├── static/            # Static assets
│   └── styles/            # SCSS stylesheets
├── quartz.config.ts       # Site & plugin configuration
├── quartz.layout.ts       # Page layout configuration
├── package.json
└── tsconfig.json
```
