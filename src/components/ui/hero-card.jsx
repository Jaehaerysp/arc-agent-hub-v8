import { cn } from '@/lib/utils'

/**
 * v9 HeroCard — same prop contract as src/ui/design-system/HeroCard.jsx
 * (eyebrow/title/description/actions/media/className/children). Renders
 * as a `<section>` (not a `Card`, which is hardcoded to a `div`) so the
 * "one hero element per page" semantics are preserved. The border/blur/
 * shadow recipe mirrors `card.jsx`/`glass-panel.jsx`; the dual-layer
 * background (brand radial gradient over the glass surface) is ported
 * 1:1 from `.ds-hero-card`.
 */
export function HeroCard({ eyebrow, title, description, actions, media, className, children }) {
  return (
    <section
      className={cn(
        'flex flex-wrap items-center justify-between gap-6 rounded-md border border-border p-6',
        'shadow-glow backdrop-blur-md max-sm:flex-col max-sm:items-stretch',
        className
      )}
      style={{ background: 'var(--gradient-radial), var(--bg-glass)' }}
    >
      <div className="min-w-[240px] flex-1">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] uppercase text-accent-neon">
            {eyebrow}
          </span>
        )}
        {title && (
          <h2 className="my-2 font-display text-[clamp(22px,3vw,var(--text-3xl))] tracking-[-0.01em] text-text-primary">
            {title}
          </h2>
        )}
        {description && <p className="max-w-[56ch] text-[length:var(--text-md)] leading-[1.6] text-text-secondary">{description}</p>}
        {actions && <div className="mt-5 flex flex-wrap items-center gap-3">{actions}</div>}
        {children}
      </div>
      {media && <div className="flex-shrink-0">{media}</div>}
    </section>
  )
}
