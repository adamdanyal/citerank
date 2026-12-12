# AGENTS.md

## What this is

CiteRank.com is an AI visibility platform (Answer Engine Optimization): it tracks how AI answer engines like ChatGPT, Claude, Perplexity, Gemini, and Google AI Overviews mention, cite, and describe brands. This repository holds the product, its marketing site, and what the live server runs.

- `platform/` — the product (app and API server), kept as its publisher released it. Never edit it: our changes live in `deploy/platform/brand` and are applied when the images are built.
- `deploy/platform` — what the live server runs
- `apps/www` — marketing site, docs, and blog (port 3001)
- `packages/config` — plans, links, and shared constants
- `packages/ui` — shared shadcn-based UI components
- `packages/og` — share images
- `packages/docs` — docs and blog content (MDX), rendered by `apps/www`

`apps/www` and `packages/*` are a **pnpm + Turborepo** workspace on **Node.js 24** (enforced via `engines`) and **TypeScript**. `platform/` is not part of that workspace: its dependencies are installed and built only inside the server's Docker builds.

## Commands

- `pnpm dev` — the site's dev server (turbo)
- `pnpm test` — Vitest unit tests
- `pnpm build` — build all packages
- `pnpm format` — Biome format
- `pnpm lint` — Biome check (errors only; warnings are not gated)
- `pnpm lint:fix` — apply everything Biome can fix on its own
- Database: NEVER RUN MIGRATIONS OR CHANGE THE LIVE DATABASE'S STRUCTURE UNLESS EXPLICITLY INSTRUCTED BY THE USER
- shadcn components: always install with the CLI (`pnpm dlx shadcn@latest add <component>`, from `packages/ui` or `apps/www` — each has its own `components.json`) — never hand-create them

Don't run formatting, linting, type checks, or tests after every change — only to diagnose what you're working on, or when asked.

Before handing work back or opening a PR, run `pnpm lint` and get it passing; CI fails on it. `pnpm lint:fix` handles the rest. Never silence a lint error with `biome-ignore` — fix the code.

## Tests

- Add tests for the purpose and externally observable behavior of the code, not its implementation shape. Do not test that internal helpers, component structure, configuration objects, or incidental markup have a particular form unless that form is itself a supported contract.
- Prefer tests that exercise a user outcome, public API, business rule, failure mode, or regression. A refactor that preserves behavior should not require test changes.

## Package management and supply-chain security

- **Always use pnpm.** Never install or run dependencies with npm, yarn, or `npx` — that sidesteps the workspace's protections.
- A dependency that more than one package uses is versioned once, in the `catalog` in `pnpm-workspace.yaml`, and each package depends on it as `"catalog:"`. Peer dependency ranges stay as written: they state compatibility, not the version we install.
- This repo enforces [pnpm supply-chain security](https://pnpm.io/supply-chain-security) via `pnpm-workspace.yaml`: `minimumReleaseAge` (a multi-day cooldown on new releases), `trustPolicy: no-downgrade`, `blockExoticSubdeps`, and an `allowBuilds` allowlist for install scripts.
- **Never weaken or bypass these controls**: don't add `minimumReleaseAgeExclude` entries, don't flip packages to `true` in `allowBuilds`, don't suppress `pnpm audit` advisories, and don't remove `overrides` (many are scoped security patches or dedup anchors). If an install fails because of these controls, that is the system working — report it instead of working around it.

## Git workflow

- Work happens in PRs against `main`.
- Commit as you go: small, atomic commits that show real progress. Don't rewrite history (amend, rebase, force-push) to make it look tidy afterward.
- Commit subjects are plain imperative sentences — no conventional-commit prefixes. Write `paginate top cited domains`, not `feat(web): paginate top cited domains`.
- Don't add coding-agent attribution (such as "Generated with …" lines or `Co-Authored-By` trailers) to commit messages or PR descriptions.

## Private data

- Unless explicitly authorized, never put identifying information or non-public stats into a PR description, commit message, issue or PR comment, or any committed text (code, comments, tests, fixtures, docs, changesets). This covers anything you get from MCP servers, databases, or APIs you've been given access to, including the GitHub API.
- That includes conversion rates, customer or user names, emails, and domains, revenue and billing figures, cloud usage amounts, traffic numbers, names of private repositories, internal projects, services, or infrastructure, and any other non-public information. Describe the change in general terms or use made-up placeholder data instead.
- This repo is public. Before running `gh pr create`, `gh pr edit`, `gh pr comment`, `gh issue`, or `git commit`, reread the text against this list and strip anything you learned while investigating that isn't already public. Notes from your investigation are the usual source of leaks.

## Comments and docs

- Adding code comments should be rare. Default to writing none; good names and clear code are the documentation.
- Add a comment only when it explains a non-obvious **why** or context the code can't show (a workaround, a surprising constraint, an external quirk). Never restate what the code already says, and don't add section labels, docstrings that echo the signature, or narration of your change.
- The same applies to docs and this file: never write down what's already derivable from the repo (what a file imports, what a script runs, how code is structured).
- Don't describe prior behavior ("previously this did X") and don't reference GitHub issues or tickets in code — that context belongs in the commit message or PR.

## Copy and UI text

- The site (`apps/www`) uses sentence case for all text: titles, headings, buttons, links, nav items, tabs, form labels, table headers, chart titles, and prose.
- The site has no dark mode. Never design or implement anything for one.
