import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * v9 Badge — same prop contract as src/ui/design-system/Badge.jsx
 * (variant/dot/size/children), Tailwind implementation. Color is never
 * the only signal — the dot is a real glyph, not decoration, per the
 * accessibility rule this mirrors from the legacy Blueprint.
 *
 * pending/confirmed/submitted/completed/rejected/expired mirror the
 * legacy `ds-badge-*` status variants 1:1 (see design-system.css) —
 * added for Jobs' `JobStatusBadge`/escrow column (see
 * docs/migration/06-tasks.md, J-1), additive only, every existing
 * variant/consumer unchanged. `pending`'s dot reuses the existing
 * `dsChipPulse` keyframe (design-system.css, still globally loaded in
 * the `legacy` layer) rather than duplicating the animation.
 * `expired` always hides its dot, matching the legacy
 * `.ds-badge-expired::before { display: none }` override.
 */
const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        muted: 'bg-bg-elevated text-text-secondary border-border',
        accent: 'bg-accent/10 text-accent-neon border-border-hover',
        success: 'bg-success/10 text-success border-success/30',
        error: 'bg-error/10 text-error border-error/30',
        warning: 'bg-warning/10 text-warning border-warning/30',
        pending: 'bg-warning/10 text-warning border-warning/30',
        confirmed: 'bg-accent-neon/10 text-accent-neon border-accent-neon/30',
        submitted: 'bg-transparent text-text-secondary border-border',
        completed: 'bg-success/10 text-success border-success/30',
        rejected: 'bg-error/10 text-error border-error/30',
        expired: 'bg-transparent text-text-dim border-border opacity-75',
      },
      size: {
        md: '',
        sm: 'px-2 py-px text-[11px]',
      },
    },
    defaultVariants: { variant: 'muted', size: 'md' },
  }
)

const dotColor = {
  muted: 'bg-text-muted',
  accent: 'bg-accent-neon',
  success: 'bg-success',
  error: 'bg-error',
  warning: 'bg-warning',
  pending: 'bg-warning animate-[dsChipPulse_1.4s_ease-in-out_infinite]',
  confirmed: 'bg-accent-neon',
  submitted: 'bg-text-secondary',
  completed: 'bg-success',
  rejected: 'bg-error',
  expired: '',
}

export function Badge({ variant = 'muted', dot = true, size = 'md', children, className }) {
  const showDot = dot && variant !== 'expired'
  return (
    <span className={cn(badgeVariants({ variant, size }), className)}>
      {showDot && <span className={cn('h-1.5 w-1.5 rounded-full', dotColor[variant])} aria-hidden="true" />}
      {children}
    </span>
  )
}
