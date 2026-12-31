# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Astro 7 portfolio and blog site (rafay99.com) with React 19 islands, Tailwind CSS styling, and Vercel deployment with ISR.

**Important workflow guidelines for assistants:**

- **Use Bun only**: Always use `bun` as the package manager (`bun run ...`, `bun x ...`). Do **not** introduce other package managers (npm, pnpm, yarn) or change the existing tooling.
- **Dev server lifecycle**: Assume the dev server is already running during normal work sessions. Do **not** start or restart `bun run dev` unless explicitly asked.
- **Validate your changes**: After non-trivial code changes, you may verify your work with:
  - `bun run lint` / `bun run lint:fix` (Biome + TypeScript type check)
  - `bun run check` (Astro diagnostics for components/templates)

## Commands

```bash
# Development
bun run dev              # Start dev server
bun run preview          # Preview production build locally

# Building
bun run build            # Astro build, then IndexNow ping (ping only runs when VERCEL_ENV=production)

# Code quality
bun run lint             # TypeScript type check (tsc --noEmit) + formatting check
bun run lint:fix         # Auto-format with Prettier
bun run check            # Astro diagnostics (template/component checks)

```

## Architecture

**Rendering**: SSR mode (`output: "server"`) on Vercel with ISR caching.

**Islands Architecture**: Astro components handle static content; React components (under `ReactComponent/`) provide client-side interactivity. React integration only includes files matching `**/ReactComponent/**` and `**/*.{jsx,tsx}`.

**Content Collections**: Two Zod-validated collections in `src/content/`:

- `blog/` (MDX) - articles with draft/archived/featured flags, tags, SEO fields
- `projects/` (MDX) - portfolio items with tech stack, categories, links

**Feature Flags**: `src/config/featureFlag/featureFlag.json` toggles site sections (blog, projects, wiki, etc.) and API endpoints. Check these flags when adding new pages or sections.

**API Routes**: `src/pages/api/` contains server endpoints (article, author, project, blog). Build them with `jsonRoute` from `src/util/api.ts`, which handles the feature flag, headers, ETag and errors.

**Content queries**: use `getPublishedPosts`, `getArchivedPosts` and `getRankedProjects` from `src/util/collections.ts` instead of filtering drafts by hand.

**Blog diagrams**: components embedded in posts live in `src/components/blog/` and share `Panel`, `palette` and `panelCss` from its `shared/` folder, plus `useCycle` and `useInView` from `src/hooks/`.

**Layouts**: `src/layouts/Page.astro` is the shell (head, header, footer) for ordinary pages; BlogPost, Project and Legal are per content type. `BaseHead.astro` in `src/components/AstroComponent/base/` handles shared `<head>` metadata.

## Path Aliases

```
@assets     → src/assets
@components → src/components
@astro      → src/components/AstroComponent
@react      → src/components/ReactComponent
@content    → src/content
@layouts    → src/layouts
@pages      → src/pages
@styles     → src/styles
@types      → src/types
@config     → src/config
@hooks      → src/hooks
@server     → src/server
@util       → src/util
```

## Key Conventions

- **Markdown**: Shiki syntax highlighting with Tokyo Night theme. Mermaid blocks excluded from syntax highlighting (rendered client-side). Reading time calculated via remark plugin (`remark-reading-time.mjs`).
- **Design tokens**: every colour, font and easing lives in the `@theme` block of `src/styles/theme.css` (Tokyo Night). Tokens double as utilities (`--color-text-soft` gives `text-text-soft`). Never hardcode a palette hex; blog diagrams that need raw hex import `src/components/blog/shared/palette.ts`.
- **Typography**: Geist (body), Geist Mono (labels, metadata), Bricolage Grotesque (display headings) and Instrument Serif italic (accents), self-hosted via fontsource. Tokens live in `src/styles/theme.css` (`--font-sans`, `--font-mono`, `--font-display`, `--font-serif`); shared editorial styles in `src/styles/editorial.css`.
- **Build optimization**: Default esbuild minification (no `console.*`/`debugger` stripping — `console.error` is intentionally kept so server API routes log to Vercel). No manual chunk groups: Rolldown's `codeSplitting.groups` also capture each match's dependencies, which once pulled mermaid's graph code onto every page. Leave splitting on defaults.
- **React Compiler**: Built into `@astrojs/react` 7 via Oxc (`react({ compiler: true })`, needs `oxc-transform-react`). The old `babel` option no longer exists.
- **Tailwind 4**: Loaded through `@tailwindcss/vite` and `src/styles/tailwind.css`, which imports the tokens from `theme.css`; there is no `tailwind.config`. Utilities live in a cascade layer, so element-level CSS must stay inside `@layer base` (see `global.css`) or it will override utilities.
- **Formatting**: Biome with tailwind plugin (class sorting). The codebase uses semicolons.
- **Content drafts**: Both `draft` and `archived` boolean fields control content visibility. Filter these when querying collections.
