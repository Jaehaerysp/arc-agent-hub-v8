# Why Tailwind v4 conflicted with the existing CSS (verified, not assumed)

## The setup found in the repo
`src/styles/index.css` had Tailwind commented out:
```css
/******** Tailwind temporarily disabled ********/
/* @import "tailwindcss"; */
```
`@tailwindcss/vite` and `tailwindcss@4.3.3` were already dependencies, and `class-variance-authority`, `clsx`, `tailwind-merge` were already installed — someone tried adopting Tailwind, hit a wall, and shipped it disabled.

## What I tested
I re-enabled `@import "tailwindcss";` verbatim and ran `npm run build`. **It built successfully** — no compile errors. So the failure a prior contributor hit wasn't a build break; it's a silent visual one. I inspected the compiled CSS output to find it:

```
@layer properties, theme, base, components, utilities;   /* emitted by @import "tailwindcss" */
```

Tailwind v4's `@import "tailwindcss"` wraps its own output in CSS **cascade layers**. The 18 legacy files (`base.css`, `components.css`, `design-system.css`, etc., ~9,900 lines total) are plain, **unlayered** CSS.

### The rule that breaks everything
Per the CSS Cascade Layers spec: **unlayered styles always beat layered styles**, regardless of selector specificity or source order. It doesn't matter that Tailwind's utilities are `!important`-free single-property rules with high effective priority within their own layer — the instant they're in *any* layer and the legacy CSS is in *none*, the legacy CSS wins every single conflict.

Concretely: `base.css` has
```css
h1, h2, h3, h4 { font-family: var(--font-display); font-weight: 600; color: var(--text-primary); }
button, input, textarea, select { font-family: inherit; color: inherit; }
```
These are unlayered. So `<h2 className="text-2xl text-white">` — even though `text-2xl`/`text-white` are valid, correctly-generated Tailwind utilities — **visually does nothing**, because the layered utility loses to the unlayered legacy rule unconditionally. This is almost certainly what the prior contributor hit: they added Tailwind classes, nothing changed on screen, and disabled the import rather than debug a cascade-layers interaction that has no error message.

## The fix (implemented, verified)
Two changes in `src/styles/index.css`:

**1. Put legacy CSS in a layer explicitly declared *before* Tailwind's layers**, so it's pinned to the lowest priority:
```css
@layer legacy;                 /* declared first = lowest priority */
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);

@import "./base.css" layer(legacy);
/* ...all 17 other legacy files, each `layer(legacy)` */
```
Now any element that gets a Tailwind utility class wins the cascade against legacy rules touching the same property — while legacy's own internal cascade (v7 files overriding v1 files, etc.) is untouched, since normal source-order rules still apply *within* one layer.

**2. Import `tailwindcss/theme.css` + `tailwindcss/utilities.css` directly — not the `tailwindcss` shorthand.** The shorthand also pulls in `preflight.css`, Tailwind's global reset (`h1`–`h6`, `button`, `fieldset`, etc., app-wide). Even sitting in a losing-priority-adjacent-but-still-real layer, Preflight would become the active style for elements the legacy reset doesn't also cover, causing app-wide drift the moment Tailwind is turned on — before a single component is migrated. Skipping Preflight means **Tailwind only ever affects an element that explicitly opts in via a class name.** Nothing else changes, anywhere, on turn-on.

## Verification performed
- `npm run build` — clean, both before and after, on the full unmodified page set.
- `npm run lint` — 0 errors (6 pre-existing `react-refresh` warnings, unrelated).
- `npx vitest run` — 215/215 tests passing, unchanged.
- Inspected the compiled `dist/assets/index-*.css` to confirm: `@layer legacy` is declared before `@layer theme`/`@layer utilities` in the output, and no Preflight rule (e.g. a bare `h1,h2,h3{...}` reset) is present.

## Token strategy — one palette, not two
`src/styles/tailwind-theme.css` (new) maps the existing CSS custom properties from `tokens.css` (`--accent`, `--bg-card`, `--radius`, `--text-primary`, ...) into Tailwind's theme via `@theme inline`, generating utilities like `bg-accent`, `text-text-primary`, `rounded-radius-md` that resolve to the *same runtime variables* the legacy system uses. There is no second color palette to keep in sync — change `tokens.css` and both systems repaint together.
