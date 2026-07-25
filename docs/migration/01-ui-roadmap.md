# v9 UI Modernization — Architecture Plan

## Constraints (non-negotiable, per project direction)
- No rewrite. No routing changes. No touching wallet/bridge/swap/jobs/trust-center/dev-tools business logic.
- All existing hooks, services, contracts, and `src/lib/*` stay untouched.
- Every step must build, lint, and pass tests before moving to the next page.

## What's changing vs. what isn't

| Layer | Status |
|---|---|
| `src/lib/**`, `src/chains`, `src/contracts`, `src/features/*/services`, `*/hooks` | **Untouched** — this is where the actual product logic lives |
| Routing (`src/app/App.jsx`, `navigation.js`) | **Untouched** |
| `src/styles/*.css` (18 legacy files, ~9,900 lines) | **Untouched content.** Only `index.css` changes, to add cascade-layer wrapping (see 02) |
| `src/ui/*.jsx`, `src/ui/design-system/*.jsx` | **Untouched, kept running.** Still power every unmigrated page |
| `src/components/ui/*.jsx` (new) | **New premium layer** — Tailwind v4 + shadcn conventions + cva + Motion |
| Page JSX (`src/features/*/pages`, `*/components`) | **Migrated incrementally**, one presentational component at a time, per the checklist in `06-tasks.md` |

## Why a new layer instead of editing legacy CSS
The legacy system is ~9,900 lines across 18 files, hand-tuned over v1–v8, and every page currently depends on it. Editing it in place to "make room" for Tailwind risks regressing all six major surfaces (wallet, bridge, swap, jobs, trust center, dev tools) at once, with no easy rollback boundary.
Building new components in `src/components/ui/` instead means:
- Legacy CSS is never edited — zero regression surface for unmigrated pages.
- Each migrated component is a single-file, single-PR, single-revert unit.
- Old and new components can render side-by-side on the same page during the transition (verified — see `02-design-system.md`).

## Layer inventory after this pass
1. `src/ui/*.jsx` + `src/styles/*.css` (v1–v6) — legacy, `.btn` / `.card` / `.badge` classes
2. `src/ui/design-system/*.jsx` + `*-v7.css` files — v7 "premium" system, `.ds-*` classes
3. `src/components/ui/*.jsx` (**new, this pass**) — Tailwind v4 + cva + Motion, shadcn conventions

Three generations is a real cost. `06-tasks.md` includes a deprecation path so (1) and eventually (2) retire once every page that uses them has a v9 replacement — but nothing is deleted in this pass.
