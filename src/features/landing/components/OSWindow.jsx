import { createContext, useContext } from 'react'
import { cn } from '@/lib/utils'
import { IconBell, IconChevronRight, IconSearch } from '../../../ui/icons'
import { usePreviewCard } from '../../../hooks/usePreviewCard'
import { useLiveClock } from '../../../hooks/useLiveTicker'

/**
 * OSWindow — v3 (Phase 2C, "Live Product Experience"). Same
 * presentation-only chrome primitive used by every module in
 * ProductWindows.jsx; v2 (Phase 2B) built the desktop-shell layout
 * (title bar → toolbar → body → footer). This pass makes that shell read
 * as *running* rather than drawn: it now tracks its own on-screen state
 * (via the same usePreviewCard rig ShowcaseMockups.jsx uses) and exposes
 * it through OSWindowLiveContext, so the window chrome AND whatever a
 * given module renders inside it (see ProductWindows.jsx) can pause their
 * looping animations the moment the window scrolls off screen instead of
 * ticking away invisibly. Still no state beyond that visibility flag, no
 * routing, nothing wired to the real app's CommandPalette.jsx or
 * notification system — purely illustrative motion.
 *
 * New in this pass (all additive):
 *   - a soft "breathing" glow on the border, only while on screen
 *   - the notification bell badge pings instead of sitting static
 *   - a live HH:MM:SS clock in the footer status bar (`showClock`, default true)
 *   - toolbar affordances (search chip, bell) get a hover lift
 */

const OSWindowLiveContext = createContext({ onScreen: false, entered: false })

/** Read the parent OSWindow's on-screen/entered state — for modules in
 * ProductWindows.jsx that want to pause their own timers off screen. */
export function useOSWindowLive() {
  return useContext(OSWindowLiveContext)
}

export function OSWindow({
  title,
  breadcrumbs = [],
  live = true,
  status = 'Operational',
  network = 'Arc Testnet',
  notifications = 0,
  showClock = true,
  className = '',
  bodyClassName = '',
  children,
}) {
  const { ref, onScreen, entered } = usePreviewCard()
  const clock = useLiveClock({ active: onScreen })

  return (
    <div
      ref={ref}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-border bg-bg-card/60 shadow-glow backdrop-blur-xl',
        'transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-border-hover hover:shadow-glow-hover',
        entered && 'osw-breathe',
        className
      )}
    >
      {/* soft top reflection — pure CSS, no extra DOM cost beyond one gradient layer */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.06] to-transparent"
        aria-hidden="true"
      />

      {/* title bar */}
      <div className="relative flex items-center gap-2 border-b border-border/70 bg-bg-elevated/60 px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        </span>
        <span className="ml-2 truncate font-mono text-xs tracking-wide text-text-muted">{title}</span>
        {live && (
          <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-success">
            <span className="relative flex h-1.5 w-1.5">
              {onScreen && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            Live
          </span>
        )}
      </div>

      {/* toolbar — breadcrumbs + command palette affordance + notifications */}
      <div className="relative flex items-center gap-3 border-b border-border/50 px-4 py-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-1 truncate text-xs text-text-muted">
          {breadcrumbs.length > 0 ? (
            breadcrumbs.map((crumb, i) => (
              <span key={crumb} className="flex items-center gap-1">
                {i > 0 && <IconChevronRight width={11} height={11} className="shrink-0 text-text-dim" />}
                <span className={i === breadcrumbs.length - 1 ? 'text-text-secondary' : ''}>{crumb}</span>
              </span>
            ))
          ) : (
            <span>&nbsp;</span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-md border border-border/70 bg-bg-elevated/60 px-2 py-1 font-mono text-[10px] text-text-muted transition-all duration-150 ease-out hover:-translate-y-px hover:border-border-hover hover:text-text-secondary sm:flex">
            <IconSearch width={11} height={11} />
            <kbd className="font-sans">&#8984;K</kbd>
          </span>
          <span className="relative flex h-6 w-6 items-center justify-center rounded-md text-text-muted transition-all duration-150 ease-out hover:-translate-y-px hover:text-text-secondary">
            <IconBell width={13} height={13} />
            {notifications > 0 && (
              <span className="absolute right-1 top-1 flex h-1.5 w-1.5">
                {onScreen && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-neon opacity-75" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-neon" />
              </span>
            )}
          </span>
        </div>
      </div>

      {/* body */}
      <div className={cn('relative p-5 sm:p-6', bodyClassName)}>
        <OSWindowLiveContext.Provider value={{ onScreen, entered }}>{children}</OSWindowLiveContext.Provider>
      </div>

      {/* footer status bar */}
      <div className="relative flex items-center justify-between border-t border-border/50 bg-bg-elevated/40 px-4 py-2 font-mono text-[10.5px] text-text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          {status}
        </span>
        <span className="flex items-center gap-3">
          {showClock && <span className="hidden tabular-nums text-text-dim sm:inline">{clock}</span>}
          <span>{network}</span>
        </span>
      </div>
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

/** Small status/tone pill — "Validated", "Pending", "Completed", etc. */
export function WindowBadge({ tone = 'neutral', children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium',
        tone === 'success' && 'border-success/30 bg-success/10 text-success',
        tone === 'accent' && 'border-border/70 bg-[var(--accent-dim)] text-accent-neon',
        tone === 'warning' && 'border-warning/30 bg-warning/10 text-warning',
        tone === 'neutral' && 'border-border/70 bg-bg-elevated/60 text-text-secondary'
      )}
    >
      {children}
    </span>
  )
}

/**
 * Horizontal step timeline — used by Bridge (settlement progress) and
 * Mission Control (execution stages). `activeIndex` marks the step
 * currently in progress (pulses); everything before it reads as done,
 * everything after as pending.
 */
export function WindowTimeline({ steps, activeIndex }) {
  return (
    <div className="flex items-center">
      {steps.map((step, i) => {
        const done = i < activeIndex
        const active = i === activeIndex
        return (
          <div key={step} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={cn(
                  'flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-medium',
                  done && 'border-success/40 bg-success/15 text-success',
                  active && 'border-accent-neon bg-[var(--accent-dim)] text-accent-neon',
                  !done && !active && 'border-border/70 bg-bg-elevated/50 text-text-dim'
                )}
              >
                {done ? '✓' : i + 1}
              </span>
              <span className={cn('whitespace-nowrap text-[10.5px]', active ? 'text-text-secondary' : 'text-text-muted')}>
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <span className={cn('mx-1.5 mb-4 h-px flex-1', done ? 'bg-success/40' : 'bg-border/70')} />
            )}
          </div>
        )
      })}
    </div>
  )
}
