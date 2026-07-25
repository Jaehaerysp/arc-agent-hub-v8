# Legacy UI → Premium UI — Page-by-Page Map

Route (`src/app/App.jsx`) | Feature dir | Legacy styles in use | Risk if migrated carelessly | Status
---|---|---|---|---
`/` (landing) | `features/landing` | `landing.css` (1,927 lines — largest file) | Marketing surface, high visual-polish bar, low logic risk | Not started
`/dashboard` | `features/dashboard` | `dashboard.css`, `dashboard-v7.css` | Mission Metrics tiles are pure presentation, low risk | **MetricCard migrated** (this pass)
`/agents`, `/agents/:wallet` | `features/agents` | `agents.css`, `marketplace-v7.css`, `profile-v7.css` | Deterministic geometric identity marks (per v6 note) must render identically — visual regression risk if colors drift | Not started
`/trust` (+ `/reputation`, `/validation` redirects) | `features/trust` | `trust-v7.css` | Read-only display, low logic risk | Not started
`/wallet` | `features/wallet` | `wallet-v7.css` | Balance/tx display only — hooks (`useTokenBalances`, polling) untouched either way | Not started
`/transfer` | `features/transfer` | `components.css`, `layout.css` | Transaction-signing UI — migrate form chrome only, never touch submit handlers | Not started
`/payments` | `features/payments` | `components.css` | Same caution as transfer | Not started
`/bridge` | `features/bridge` | `bridge-v7.css` | Multi-step flow — migrate step-by-step, verify state machine untouched | Not started
`/swap` | `features/swap` | `swap.css` (scoped, already isolated) | Already the most isolated legacy stylesheet — good next candidate after Dashboard | **Fully migrated (SW-1)** — Panel/FieldGroup/Input/Button/Badge/IconButton/Chip/Select/EmptyState/Container/Section/HeroCard/Skeleton, all Tailwind
`/jobs`, `/jobs/create`, `/jobs/history`, `/jobs/:id` | `features/jobs` | `jobs.css`, `jobs-v7.css` | Table-heavy — `Table` v9 primitive needed first (see 04) | **Fully migrated (J-1)** — Container/Section/Panel/Button/Badge/FieldGroup+Input+Textarea/Skeleton/EmptyState/Grid/MetricCard/HeroCard/SearchInput/Chip/Select/GlassPanel/Table, all Tailwind
`/settings` | `features/settings` | `components.css`, `wallet-v7.css` (`.wv7-settings-*`) | Low risk, good early candidate | **Fully migrated** — Container/Section/Panel/Tabs/Button/Badge/EmptyState, all Tailwind
`/developer-tools` | `features/devtools`, `features/developer-tools` | `components.css`, `features.css` | Low risk | **Fully migrated (DT-1)** — Container/Section/Panel/Grid/Badge/EmptyState/Button, all Tailwind

## Sequencing rule
Migrate in order of **rising risk**: Settings/Dev Tools/Dashboard tiles first (pure display, no transaction flows), then Trust/Wallet/Agents (read-heavy), then Jobs (tables), then Transfer/Payments/Bridge/Swap last (transaction-signing flows — highest cost if a visual regression hides a real button or misreads a confirmation state).

## Per-page migration checklist (apply to every page)
1. Identify presentational-only components first (cards, badges, stat tiles, headers) — migrate those before touching forms or tables.
2. Build/reuse the v9 primitive in `src/components/ui/`.
3. Swap the import in the feature component. Change the import line and JSX only — never touch the hook calls, service imports, or prop values passed in from the page.
4. `npm run build && npm run lint && npx vitest run` — all three must stay green.
5. One page (or one component within a large page) per commit, so any regression has a one-line revert.
