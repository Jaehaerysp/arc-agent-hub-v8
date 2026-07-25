# Animation — Motion (motion/react)

`motion` (^12.42.2) was already a dependency, unused in any `.jsx` file. `src/ui/design-system/motion.js` already defines duration/ease *tokens* (mirroring `tokens.css` `--duration-*` / `--ease-*`) but the actual animation implementations across the app are hand-written CSS `transition`s.

## Approach
`src/components/motion/variants.js` (new) defines shared Motion variants — `fadeInUp`, `staggerContainer`, `scaleIn` — using the exact same duration/ease values as `tokens.css`, so a Motion-animated v9 component feels identical in pacing to a CSS-transition legacy component sitting next to it on the same page during migration.

Import path: `motion/react` (the package's React entry point — verified against `node_modules/motion/package.json` exports: `.`, `./react`, `./react-client`, `./mini`, `./react-m`, `./react-mini`).

## Where it's used so far
- `src/components/ui/card.jsx` — optional `animate` prop, entrance fade/slide.
- `src/components/ui/metric-card.jsx` — entrance + `whileHover` lift, replacing the CSS `:hover { transform }` pattern from `ds-metric-card`.

## Rule going forward
Don't animate legacy (`.btn`, `.card`, `.ds-*`) components with Motion — they already have CSS transitions tuned to the same tokens; wrapping them in `motion.div` would double-animate or fight the CSS transition. Motion is for new/migrated components only.
