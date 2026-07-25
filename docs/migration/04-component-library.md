# v9 Component Library — `src/components/`

## Files added this pass
```
components.json                          shadcn/ui config — style: new-york, aliases → @/components, @/lib/utils, @/components/ui
src/lib/utils.js                         cn() — clsx + tailwind-merge, standard shadcn helper
src/styles/tailwind-theme.css            @theme inline mapping of tokens.css → Tailwind theme
src/components/ui/button.jsx             Button — cva variants: primary/secondary/ghost/danger/success × sm/md/lg/icon
src/components/ui/card.jsx               Card, CardHeader, CardTitle, CardContent
src/components/ui/metric-card.jsx        MetricCard — first live migration target (Dashboard)
src/components/motion/variants.js        Shared Motion variants (fadeInUp, staggerContainer, scaleIn)
```

## Conventions
- **Location**: shadcn-style components live in `src/components/ui/`, lowercase-hyphen filenames (`metric-card.jsx`, not `MetricCard.jsx`) — matches shadcn CLI output, so future `npx shadcn add <x>` drops files into the same place without renaming.
- **Styling**: Tailwind utility classes only, via the tokens mapped in `tailwind-theme.css`. No new hand-written CSS files.
- **Variants**: `class-variance-authority` (`cva`), one variants object per component, `defaultVariants` set.
- **Class merging**: always `cn(...)` from `@/lib/utils`, never manual string concatenation — so a consumer's `className` prop can override a default without specificity fights (tailwind-merge resolves conflicting utility classes correctly).
- **Icons**: `lucide-react` for any new icon in a v9 component. Existing hand-drawn SVGs in `src/ui/icons.jsx` stay as-is for legacy components — don't mix the two icon sets within one migrated component.
- **Motion**: only in v9 components (see `03-animation-system.md`).

## Example: Button
```jsx
import { Button } from '@/components/ui/button'

<Button variant="primary" size="lg" loading={isSubmitting}>
  Register Agent
</Button>
```
`variant`/`size` map 1:1 in spirit to the legacy `src/ui/Button.jsx` (`btn-primary`, `btn-lg`) and `src/ui/design-system/Button.jsx` (`ds-btn-primary`) APIs, so swapping an import is a low-diff change in a migrated file — same prop names, same behavior, different implementation underneath.

## Example: Card
```jsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

<Card animate>
  <CardHeader><CardTitle>Recent Jobs</CardTitle></CardHeader>
  <CardContent>...</CardContent>
</Card>
```

## Not built yet (next batch, per `06-tasks.md`)
`Badge`, `Input`, `Select`, `Dialog`, `Tabs`, `Table`, `Tooltip` — legacy equivalents exist in both `src/ui/` and `src/ui/design-system/`; each needs its own audit of prop surface before a v9 version is built, so they're sequenced into the page-by-page plan rather than built speculatively here.
