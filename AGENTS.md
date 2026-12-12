<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project

OpenDayCare is a Spanish-language (Rioplatense) daycare app with staff and family roles. The staff feed is implemented at `/` (`app/page.tsx`) as a static screen: the `AppShell` + `Sidebar` shell plus `FeedHeader`, `Composer`, `PostCard`, `PostBadge`, and `Avatar` primitives under `components/`, all fed by typed mock data in `lib/mock-feed.ts`. There are no other routes, auth, data layer, database, or API route yet. The palette and shadows live as Tailwind v4 tokens in `app/globals.css` (`@theme`); reach for those tokens instead of hex values.

## Commands

- `npm run dev` / `npm run build` — Next.js 16 with Turbopack; the build also runs TypeScript.
- `npm run lint` — ESLint flat config. `references/**` is ignored because it contains generated design artifacts, not app code.
- `npx tsc --noEmit` — quick typecheck without a full build.
- No test runner or test script is configured.

## Design references

- `references/pantallas/index.dc.html` indexes 15 standalone screens covering the staff flow (feed, children, notices, account) and family flow (feed, post detail, day summary, account). `references/screenshots/*.png` are snapshots of the same screens.
- Open the `.dc.html` files directly; `support.js` loads React 18 and Babel from unpkg. They are prototypes: don't import `support.js` or ship the generated HTML; port the screens to React/Tailwind.
- UI copy is Spanish with voseo ("Publicá", "Ingresá"); match the reference wording. The references use Fredoka for headings and Nunito for body text; `app/layout.tsx` loads both with `next/font/google`, and `app/globals.css` exposes them as `--font-display` / `--font-sans`.

## Stack quirks

- `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts`; `partialPrefetching` requires `cacheComponents`, so don't disable one alone. Dynamic data requires Suspense boundaries; opt into caching with `use cache`. Read `node_modules/next/dist/docs/` before adding data fetching.
- `LayoutProps<'/route'>` and `PageProps<'/route'>` are global generated types (`.next/types/routes.d.ts`). Don't import or hand-write them.
- Tailwind CSS v4 is CSS-first: no `tailwind.config.*` and no PostCSS config. `app/globals.css` imports `tailwindcss` and defines tokens with `@theme`; `next.config.ts` wires the `@tailwindcss/turbopack` loader. Don't add a v3-style config.
- `@/*` maps to the repo root (`./*`), not `src/`; there is no `src/` directory.

## Spec workflow

- User-invoked skills live in `.agents/skills/spec` and `.agents/skills/spec-impl`; they are hidden from the model and must be invoked explicitly.
- Specs belong in `specs/NN-slug.md` (currently `01-feed-home.md`). `spec-impl` only proceeds when the spec status means Approved and creates a `spec-NN-slug` branch.
- Acceptance criteria are verified by the project agent `.opencode/agents/spec-verify.md` (primary mode, vision model). It runs build/lint, checks the code against Context7 docs, captures Playwright screenshots in `.playwright-mcp/`, and only ticks checkboxes it could prove in that session. It never edits app code.

## MCPs

- Playwright: screenshots and pretty much anything playwright-related must be saved in `.playwright-mcp` folder
- Context7: use this mcp to fetch up to date documentation about used technologies
