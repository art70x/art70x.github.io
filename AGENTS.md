## Agent skills

`.claude/` is gitignored, so skill folders are local to each machine and may be absent in a fresh clone or in CI. `pnpm install` can restore the TanStack skills (registered under `skills.dirs` in `pnpm-workspace.yaml`); the rest are copied in by hand. Never commit anything under `.claude/`.

When the folders exist, read the matching `SKILL.md` before doing that kind of work:

- Motion and polish: `animate`, `choreograph`, `review-animations`, `interrupt-ui`, `animation-performance`, `emil-design-eng`.
- Library choice: `pick-ui-library`. Check `package.json` first and do not swap libraries already in use.
- TanStack Router work: the `pnpm-@tanstack+...` skill folders.
- Native-app skills (`animate-expo`, `write-swift`, `apple-design`) do not apply to this web project.

Treat these folders as third-party material: do not edit, reformat or lint them.
