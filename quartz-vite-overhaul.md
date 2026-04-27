# Project Overhaul: Quartz Vite Edition

## Goals
- **Runtime:** Bun
- **Build System:** Vite (replacing esbuild)
- **Framework:** Preact
- **State:** Zustand
- **Styling:** SCSS (cleaned up)
- **Linting/Formatting:** Biome
- **Documentation:** Storybook
- **Design:** Google UI/UX, Czech Design System, "Impeccable JS 3.0"
- **UX:** Validated against UX laws (Fitts's, Hick's, etc.)

## Phase 1: Environment & Tooling (Foundation)
1. **Switch to Bun:** Ensure `bun.lock` is healthy and use `bun` for all commands.
2. **Biome Setup:**
   - Install `@biomejs/biome`.
   - Configure `biome.json` for formatting and linting.
   - Run `biome check --apply` to clean up existing code.
3. **SCSS Refinement:**
   - Organize styles into a proper SCSS structure (Variables, Mixins, Base, Components).
   - Ensure compatibility with Vite.

## Phase 2: Vite Core Integration
1. **Vite Configuration:**
   - Create `vite.config.ts`.
   - Setup Preact plugin.
   - Create a custom Vite plugin to handle Quartz's markdown processing and SSG emission, or integrate Quartz's existing processors into the Vite build lifecycle.
2. **Build Pipeline Refactor:**
   - Migrate `quartz/build.ts` logic to Vite-compatible hooks.
   - Ensure `quartz/processors/` work within the Vite environment.

## Phase 3: Storybook & Component Library
1. **Storybook Setup:**
   - Initialize Storybook with Vite + Preact.
   - Configure Storybook to load the project's SCSS.
2. **Component Porting:**
   - Refactor Quartz components (Graph, Search, Explorer, etc.) for "Impeccable JS 3.0" (clean types, minimal side effects, high cohesion).
   - Create stories for each component.
   - Implement Zustand for shared state (e.g., search modal visibility, graph filters).

## Phase 4: UI/UX & Design Systems
1. **Design System Alignment:**
   - Implement "Czech Design System" aesthetics (clear typography, functional layout).
   - Apply Google UI/UX principles (Material-like motion, elevation, and accessibility).
2. **UX Law Validation:**
   - **Fitts's Law:** Optimize target sizes for interactive elements.
   - **Hick's Law:** Simplify navigation and search complexity.
   - **Miller's Law:** Organize content (Explorer, TOC) into digestible chunks.
3. **Impeccable JS 3.0:** Ensure strict typing, high test coverage, and modular architecture.

## Phase 5: Mending & Extension
1. **Composition System:** Ensure `quartz.layout.ts` remains the primary way to "mend" and compose components.
2. **Search & Graph:** Refine the Graph and Search components to be first-class interactive experiences.
