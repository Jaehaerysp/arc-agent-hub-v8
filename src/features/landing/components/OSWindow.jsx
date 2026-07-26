import { cn } from '@/lib/utils'

/**
 * OSWindow — shared "real product window" chrome for the post-hero
 * Product Showcase (see ProductWindows.jsx / ProductShowcase.jsx).
 * Presentation-only primitive: a title bar (status dots + label + a Live
 * pill) over a glass panel body. No data, routing, or contract logic
 * lives here — every window that uses it supplies its own static,
 * clearly-illustrative content the same way ShowcaseMockups.jsx already
 * does elsewhere on this page.
 */
export function OSWindow({ title, live = true, className = '', bodyClassName = '', children }) {
  return (
    <div
      className={cn(
        'relative rounded-2xl border border-border bg-bg-card/60 shadow-glow backdrop-blur-xl',
        className
      )}
    >
      <div className="flex items-center gap-2 rounded-t-2xl border-b border-border/70 bg-bg-elevated/60 px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        </span>
        <span className="ml-2 truncate font-mono text-xs tracking-wide text-text-muted">{title}</span>
        {live && (
          <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            Live
          </span>
        )}
      </div>
      <div className={cn('p-5 sm:p-6', bodyClassName)}>{children}</div>
    </div>
  )
}

/** Small stat tile used inside several windows (Dashboard, Analytics, Reputation). */
export function WindowStat({ label, value, delta, tone = 'neutral' }) {
  return (
    <div className="rounded-xl border border-border/70 bg-bg-elevated/50 px-4 py-3">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">{label}</p>
      <p className="mt-1.5 font-display text-xl text-text-primary">{value}</p>
      {delta && (
        <p
          className={cn(
            'mt-0.5 text-xs font-medium',
            tone === 'up' && 'text-success',
            tone === 'down' && 'text-error',
            tone === 'neutral' && 'text-text-muted'
          )}
        >
          {delta}
        </p>
      )}
    </div>
  )
}

/** Labeled row used for asset/token/validator lists inside several windows. */
export function WindowRow({ icon: Icon, title, subtitle, value, valueSub, valueTone = 'neutral' }) {
  return (
    <div className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-bg-elevated/40">
      {Icon && (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-dim)] text-accent-neon">
          <Icon width={15} height={15} />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-text-primary">{title}</p>
        {subtitle && <p className="truncate text-xs text-text-muted">{subtitle}</p>}
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm font-medium text-text-primary">{value}</p>
        {valueSub && (
          <p
            className={cn(
              'text-xs',
              valueTone === 'up' && 'text-success',
              valueTone === 'down' && 'text-error',
              valueTone === 'neutral' && 'text-text-muted'
            )}
          >
            {valueSub}
          </p>
        )}
      </div>
    </div>
  )
}
