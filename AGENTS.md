Context file for AI coding agents (Claude, Copilot, Codex, etc.).
Read this before touching any file in this repo.

## What this is

Personal portfolio site for art70x. Single deployable unit.
Live at: https://art70x.github.io

## Stack

| Tool                            | Notes                                                                  |
| ------------------------------- | ---------------------------------------------------------------------- |
| React 19                        | UI framework                                                           |
| TypeScript 6                    | Strict mode                                                            |
| Vite                            | via `vite-plus` — see `pnpm-workspace.yaml` catalog for pinned version |
| Tailwind CSS v4                 | Config in `src/main.css` via `@theme {}`. No `tailwind.config.*`.      |
| TanStack Router                 | File-based routing in `src/routes/`. Intentional — routes planned.     |
| @phosphor-icons/react           | Icon library. Do not substitute.                                       |
| @fontsource-variable/montserrat | Self-hosted font. No Google Fonts CDN.                                 |
| pnpm 12                         | Package manager. Do not use npm or yarn.                               |

## Project structure

```
src/
  components/     # One file per UI component
  data/
    projects.ts   # Featured projects + static fallback data
    useRepos.ts   # GitHub API hook (fetches live repo data)
  routes/
    __root.tsx    # Root layout (bare Outlet)
    index.tsx     # Home: Hero → Projects → About → Contact → Footer
  main.css        # Global styles + Tailwind @theme tokens
  main.tsx        # Entry point
  router.tsx      # TanStack Router factory
  routeTree.gen.ts  # AUTO-GENERATED — do not edit, do not commit
public/           # logo.webp, og.webp, icon-light.png, icon-dark.png
.github/          # GitHub Actions: CI + Pages deployment
pnpm-workspace.yaml  # Catalog (Vite pinning), allowBuilds, TanStack permissions
vite.config.ts    # Build config using vite-plus defineConfig
```

## Design tokens (`src/main.css`)

```css
--font-sans: 'Montserrat Variable', Segoe UI, Roboto, Arial, sans-serif
--font-mono: JetBrains Mono, Fira Code, ...
--color-ink:  #0b0b0b   /* page background */
--color-line: #303030   /* borders */
--color-mute: #a0a0a0   /* secondary / muted text */
--breakpoint-tab: 761px;
```

Custom utilities: `wrap` (max-width container), `eyebrow` (label style), `section` (section spacing).

## Routes

- `/` — Home page (Hero, Projects, About, Contact) — LIVE

<!-- - `/work/:slug` — Individual project page — PLANNED-->
<!-- - `/blog` — Writing — MAYBE-->

## GitHub API (Work section)

`src/data/useRepos.ts` fetches all public repos from the GitHub API (unauthenticated, 60 req/h).
`src/data/projects.ts` defines 4 featured repos by name + static fallback descriptions/tags.
`Projects.tsx` merges them: live description/language from API overlays the static snapshot.
On fetch failure (rate limit, network), the static snapshot shows silently — no error state.

Do not add auth tokens to the client bundle.

## Commands

```bash
pnpm dev        # dev server :3000
pnpm build      # production build → dist/
pnpm preview    # preview build locally
pnpm check      # type-check + lint
pnpm lint       # lint with auto-fix
pnpm format     # format via vite-plus fmt
```

## What NOT to do

- Do not edit `src/routeTree.gen.ts` (generated)
- Do not add Google Fonts `<link>` tags (font is self-hosted)
- Do not remove TanStack Router
- Do not switch icon libraries
- Do not add state management (useState is enough)
- Do not use CSS-in-JS
- Do not change dark theme to light
- Do not put devDependencies in `dependencies`
- Do not modify `pnpm-workspace.yaml` catalog/overrides without understanding it
- Do not use npm or yarn

## Design language

Near-black (`#0b0b0b`) background. White text at opacity steps for hierarchy.
Montserrat Variable for all type. Uppercase tracking for eyebrows and nav.
Phosphor icons, regular weight. Motif: "CREATE / IMPROVE / REPEAT" — keep it.
