---
title: "Atomic Rich Template"
description: "Copy-paste template showing the broadest useful Quartz + Obsidian authoring patterns."
date: 2026-04-26
tags:
  - site-templates
  - authoring
  - quartz
aliases:
  - rich page template
permalink: "/templates/atomic-rich-template"
draft: false
cssclasses:
  - template-page
---

%% Duplicate this file, rename it, replace the placeholders, and delete whatever you do not need. %%
%% Keep `draft: true` until the page is ready. Change it to `false` when you want it published. %%

# <Page Title>

> <One-line thesis, hook, or summary.>

[Primary Link](https://example.com) · [Source](https://github.com/example/repo) · [[related-note]] · [[related-note#section-name|Jump to a section]]

## Snapshot

- **What it is:** <One sentence>
- **Why it matters:** <One sentence>
- **Status:** <Draft / Live / In Progress / Archived>
- **Role:** <Designer / Engineer / Researcher / etc.>
- **Stack:** <TypeScript / Quartz / WebGL / etc.>

> [!info] Fast Start
> Replace the angle-bracket placeholders, keep the sections that help the idea, and cut everything else.

## Hero Media

![assets/your-image.png](/assets/editorial-photo-01.svg)

![[assets/editorial-photo-02.svg]]

<iframe
  src="/assets/embedded-demo/index.html"
  title="Embedded demo placeholder"
  width="100%"
  height="520"
></iframe>

> [!tip] Media placeholders
> This published template uses real local placeholder assets so the page stays clean in preview and production. Replace them with your own files in `content/assets/` when you duplicate the template.

```html
<video controls preload="metadata" poster="/assets/editorial-video-poster.svg">
  <source src="/assets/your-video.mp4" type="video/mp4" />
</video>

<audio controls src="/assets/your-audio.mp3"></audio>
```

## Core Idea

Write the plain-language explanation here. Use **bold**, _italics_, ==highlight==, `inline code`, and footnotes when useful.[^note]

This paragraph can hold a block reference if you want to transclude or deep-link to it later. ^core-idea

## Internal Linking

- Link to another page: [[works]]
- Link to a heading: [[works#2026]]
- Link with custom text: [[works#2026|See 2026 projects]]
- Link to a block after renaming the page: [[your-page-slug#^core-idea|Reference the core idea block]]
- Embed a whole note: `![[related-note]]`
- Embed one section: `![[related-note#section-name]]`
- Embed one block: `![[related-note#^block-id]]`

## Structured Sections

### Problem

<What was broken, missing, slow, confusing, or worth exploring?>

### Constraint

<What made it hard?>

### Approach

<What you did and why?>

### Result

<What changed, improved, shipped, or was learned?>

## Callouts

> [!note] Note
> Use for context or framing.

> [!tip] Tip
> Use for practical shortcuts.

> [!warning] Warning
> Use for caveats, tradeoffs, or fragile edges.

> [!success] Outcome
> Use for results, wins, or confirmed behavior.

## Lists

- One sharp point
- Another sharp point
- A third sharp point

1. First step
2. Second step
3. Third step

- [ ] Open question
- [ ] Follow-up task
- [x] Something finished

## Table

| Area    | Decision | Why      |
| ------- | -------- | -------- |
| Design  | <Choice> | <Reason> |
| Tech    | <Choice> | <Reason> |
| Content | <Choice> | <Reason> |

## Quote

> <Useful quote, excerpt, or principle.>

## Code

```ts
type ProjectCard = {
  title: string
  status: "draft" | "live"
  tags: string[]
}

const project: ProjectCard = {
  title: "<Project Name>",
  status: "live",
  tags: ["design", "engineering"],
}
```

## Mermaid

```mermaid
flowchart LR
  A[Idea] --> B[Draft]
  B --> C[Build]
  C --> D[Ship]
```

## Math

Inline math: $E = mc^2$

Block math:

$$
f(x) = \int_{-\infty}^{\infty} \hat{f}(\xi)e^{2\pi i \xi x} d\xi
$$

## HTML Blocks

<details>
  <summary>Expandable detail</summary>
  <p>Use this when the page benefits from progressive disclosure.</p>
</details>

<div class="custom-panel">
  <strong>Custom HTML wrapper</strong>
  <p>Raw HTML works inside Markdown for richer layouts and embeds.</p>
</div>

## Data / Evidence

| Metric     | Before | After |
| ---------- | ------ | ----- |
| Load time  | <x>    | <y>   |
| Conversion | <x>    | <y>   |
| Accuracy   | <x>    | <y>   |

## External References

- [Example article](https://example.com)
- [Example repo](https://github.com/example/repo)
- [Example video](https://www.youtube.com/watch?v=dQw4w9WgXcQ)

## Tags In Body

You can also mention inline tags like #design-engineering and #computer-vision when that helps your graph and tag pages.

## Publish Checklist

- [ ] Title and description are real
- [ ] Placeholder links removed
- [ ] Assets added to `content/assets/`
- [ ] `draft: true` changed to `draft: false`
- [ ] Internal links resolved

## Notes About CSS And JS

- For page-level richness, raw HTML like `<video>`, `<iframe>`, `<details>`, and custom wrappers works well inside Markdown.
- For reusable styling and interactivity, put CSS and JS in Quartz components under `quartz/components/` and `quartz/components/scripts/*.inline.ts`.
- Obsidian-style links work in Markdown, but this repo does not enable Obsidian embeds inside raw HTML blocks.

[^note]: Footnotes work too, which is useful for asides, sources, and citations.
