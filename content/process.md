---
title: Process — How the Work Gets Done
description: Problem → Constraint → Metric. A transparent look at the design engineering methodology.
cssclasses:
  - portfolio-page
---

> How the work gets done. Problem → Constraint → Metric.

---

## Philosophy: Inverse-Law

> "The more you leave out, the more you magnify what remains."

This portfolio follows three mentors:

1. **Rick Rubin** — Essentialism. Strip away everything that doesn't serve the core message. If it doesn't make a recruiter want to schedule a call, it doesn't belong.

2. **PG LANG** — Purposeful boldness. Every element is intentional. No filler. The work speaks; the design amplifies. Fearless creative vision meets technical execution.

3. **Light Phone** — Digital restraint. Calm over chaos. Focus over feature-bloat. Presence over notification anxiety. The interface gets out of the way so the proof can breathe.

---

## The Four Stages

### 01 — Research & Discovery

```
┌─────────┐
│ OBSERVE │
│  & MAP  │
└────┬────┘
     ↓
```

Deep dive into the problem space. Understand constraints, audit existing solutions, identify opportunities.

**Questions I ask:**

- What is the core user need?
- What are the technical constraints?
- What has already been tried and failed?
- What would make this _delightful_, not just functional?

---

### 02 — Prototype & Explore

```
┌─────────┐
│  BUILD  │
│  BREAK  │
│ REBUILD │
└────┬────┘
     ↓
```

Rapid iteration through code sketches, visual experiments, and technical proof-of-concepts.

**Methods:**

- Code sketches in CodePen or local sandbox
- Visual moodboards and type studies
- Technical spikes for uncertain technologies
- Constraint-based design (what if we remove X?)

---

### 03 — Refine & Polish

```
┌─────────┐
│ ITERATE │
│ ITERATE │
│ ITERATE │
└────┬────┘
     ↓
```

Transform rough prototypes into production-ready artifacts. Details matter.

**Checklist:**

- [ ] Responsive from 320px to 3840px
- [ ] WCAG AA minimum (AAA on accessible theme)
- [ ] Performance budget met (< 3s LCP)
- [ ] Interaction states defined (hover, focus, active, disabled)
- [ ] Edge cases handled (empty states, errors, loading)

---

### 04 — Ship & Document

```
┌─────────┐
│ RELEASE │
│ & SHARE │
└─────────┘
```

Deploy to the world. Write about the journey. Share the source.

**Deliverables:**

- Live URL with real data
- Case study documenting decisions
- Open source when possible
- Post-mortem: what worked, what didn't

---

## Tools & Stack

| Layer       | Technology                           |
| ----------- | ------------------------------------ |
| Framework   | Astro 6 + Svelte 5 + React 19        |
| Backend     | Convex (real-time, 26 tables)        |
| CMS         | Sanity (editorial with live preview) |
| Styling     | Pure CSS + OKLCH design tokens       |
| Type System | TypeScript end-to-end                |
| Testing     | Playwright + Vitest                  |
| Graphics    | Three.js · WebGL · WebGPU · WASM     |

---

## Metrics That Matter

| Metric                 | Target       | Why                                   |
| ---------------------- | ------------ | ------------------------------------- |
| Time to Interactive    | < 3s         | Perception of speed                   |
| Lighthouse Performance | > 90         | Objective quality                     |
| Accessibility Score    | > 95         | Inclusion is non-negotiable           |
| Responsive Range       | 320px–3840px | Every device is a first-class citizen |
| Test Coverage          | > 80%        | Confidence to refactor                |

---

## Design System Tokens

- **5 themes**: Accessible (WCAG AAA), Minimal, Studio, Terminal (dark), Darkroom, Inverse
- **9 fonts**: Inter, Crimson Pro, JetBrains Mono, Fira Code, Space Grotesk, Rubik, IBM Plex Mono, Times New Roman, Helvetica
- **Golden ratio spacing**: `--space-xs` to `--space-6xl`
- **Keyboard shortcuts**: `T` cycles themes, `F` opens font switcher, `?` or `/` opens command palette

---

> **150+ commits** deep into this system. **35M+ tokens** of context engineering. The proof is the prototype you're looking at.
