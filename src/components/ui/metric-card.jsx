import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

/**
 * Premium replacement for src/ui/design-system/MetricCard.jsx, built on
 * Tailwind utilities + Motion instead of ds-metric-card CSS. Same props,
 * same data contract — first real page-by-page migration target
 * (Dashboard "Mission Metrics" tiles). See docs/migration/06-tasks.md.
 */
export function MetricCard({ label, value, icon, trend, accent = false, sub, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2 }}
      className={cn(
        'rounded-md border border-border bg-bg-card/60 backdrop-blur-md p-4',
        'shadow-glow hover:border-border-hover hover:shadow-glow-hover',
        'transition-colors duration-150',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-medium text-text-secondary">{label}</span>
        {icon && <span className="text-text-muted">{icon}</span>}
      </div>

      <div
        className={cn(
          'font-display text-2xl font-semibold tabular-nums',
          accent
            ? 'bg-gradient-to-br from-accent via-accent-2 to-accent-neon bg-clip-text text-transparent'
            : 'text-text-primary'
        )}
      >
        {value}
      </div>

      {(sub || trend) && (
        <div className="mt-1.5 flex items-center gap-2 text-xs text-text-muted">
          {trend && (
            <span
              className={cn(
                'font-medium',
                trend.direction === 'up' && 'text-success',
                trend.direction === 'down' && 'text-error'
              )}
            >
              {trend.direction === 'up' ? '↑' : trend.direction === 'down' ? '↓' : ''} {trend.value}
            </span>
          )}
          {sub && <span>{sub}</span>}
        </div>
      )}
    </motion.div>
  )
}
