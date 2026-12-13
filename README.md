# art70x — Frontend Developer Portfolio

Personal portfolio of art70x, a frontend developer and student. It introduces my work, highlights selected projects, lists my current stack, and links to my developer profiles.

**Live site:** [art70x.github.io](https://art70x.github.io/)

## Featured projects

The Work section shows four projects. Descriptions and links update from the GitHub API when it is reachable, and fall back to a bundled snapshot when it is not.

- **[Plain2TeX](https://github.com/art70x/Plain2TeX)** — Convert plain-text math expressions into typeset LaTeX, with export and copy options.
- **[arraykit](https://github.com/art70x/arraykit)** — Build JSON objects and arrays visually, preview results, reorder fields, and work with datasets.
- **[Vuetrix](https://github.com/art70x/Vuetrix)** — A Vue 3 and TypeScript starter template for clean frontend projects.
- **[JSONotations](https://github.com/art70x/JSONotations)** — A concept for visualizing and inspecting structured JSON data.

## Built with

- [React 19](https://react.dev) and TypeScript (strict)
- [Vite+](https://viteplus.dev) (`vp`) for dev, build, lint and format
- [Tailwind CSS v4](https://tailwindcss.com), configured in CSS
- [TanStack Router](https://tanstack.com/router) with file-based routes
- [Phosphor Icons](https://phosphoricons.com) for icons
- Geist and JetBrains Mono, self-hosted with Fontsource
- [pnpm](https://pnpm.io) as the package manager
- GitHub Pages for hosting

## Getting started

Requires [pnpm](https://pnpm.io/installation).

```bash
pnpm install
pnpm dev
```

The dev server runs at `http://localhost:3000`.

## Scripts

- `pnpm dev` starts the dev server on port 3000.
- `pnpm build` creates the production build in `dist/`.
- `pnpm preview` serves the production build locally.
- `pnpm lint` runs the type-aware linter.
- `pnpm format` formats the code and applies lint fixes.
- `pnpm check` verifies formatting without changing files.
- `pnpm generate-routes` regenerates `src/routeTree.gen.ts`.
- `pnpm taze` interactively updates dependencies.

A pre-commit hook runs `vp check --fix` on staged files.

## Project structure

```
src/
  components/   Header, Hero, Projects, ProjectCard, About, Contact, Footer,
                Btn, Tag, SectionHead, Reveal
  css/          main.css (Tailwind theme, base styles, motion), type.css (fonts)
  data/         projects.ts (featured projects), useRepos.ts (GitHub API hook)
  routes/       File-based routes: __root.tsx, index.tsx
  main.tsx      App entry
  router.tsx    Router setup
public/         Icons, logo, social image, robots.txt, sitemap.xml
```

## How the Work section loads

`useRepos` requests `art70x`'s public repositories from the GitHub API without authentication, which allows 60 requests per hour. `Projects` matches the four featured repos by name and overlays the live description, link and language. If the request fails or is rate-limited, the snapshot in `src/data/projects.ts` stays on screen with no error state.

## Motion and accessibility

Motion is small and purposeful: a short hero entrance, one fade-in per section, and press and hover feedback on buttons and cards. Movement respects `prefers-reduced-motion`, and the page includes a skip link, a `main` landmark and visible keyboard focus.

## Deployment

The site is built with `pnpm build` and deployed to GitHub Pages by the workflows in `.github/workflows/`.

## For AI coding agents

See [AGENTS.md](./AGENTS.md) for conventions, commands and project rules.

## License

MIT. See [LICENSE](./LICENSE).
