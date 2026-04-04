# AGENTS.md

This file documents the **local environment context** and **operational constraints** for AI/code agents working in this workspace.

## Workspace + environment

- **Workspace root**: `c:\Users\Lobdhi\OneDrive\Documents\Vibe Coding\Vibe-portfolio`
- **OS**: Windows (`win32 10.0.26200`)
- **Shell**: PowerShell
- **Today (session context)**: Tuesday Mar 31, 2026
- **Git repo**: **No** (the workspace root is not a git repository)

## Project location

The actual portfolio app lives under:

- **App directory**: `molecular-main`
- **Stack**: **Astro** (static site) + **Tailwind CSS v4** (via `@tailwindcss/vite` in `molecular-main/astro.config.mjs`)

### Astro + Tailwind (where things live)

- **Tailwind entry**: `molecular-main/src/styles/global.css` (`@import "tailwindcss"` + `@theme` / `@layer` utilities)
- **Layouts / pages**: `molecular-main/src/layouts/*.astro`, `molecular-main/src/pages/*.astro`
- **UI pieces**: `molecular-main/src/components/*.astro`
- **Static assets** (images, favicon): `molecular-main/public/`
- **Details**: `molecular-main/README.md`

## Run/build commands (from `molecular-main`)

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Repo/agent constraints (important)

- **Primary worktree only**: If this directory is a git workspace within the current directory, do not search or edit non-primary worktrees unless the user explicitly requests it.
- **Don’t leak local paths**: Prefer relative paths in instructions and docs; only use absolute paths when unavoidable.
- **Avoid committing by default**: Do not create commits or push unless the user explicitly asks.

## Useful pointers (app)

From `molecular-main/README.md`:

- **Site-wide identity and links**: `molecular-main/src/data/site.ts`
- **Projects list data**: `molecular-main/src/data/projects.ts`
- **Pages**: `molecular-main/src/pages/index.astro`, `molecular-main/src/pages/about.astro`, `molecular-main/src/pages/projects.astro`

