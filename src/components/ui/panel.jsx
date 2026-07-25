import { Card } from './card'
import { cn } from '@/lib/utils'

/**
 * v9 Panel — same prop contract as src/ui/design-system/Panel.jsx
 * (icon/title/subtitle/actions/footer/padding/children). Header only
 * renders when at least one of icon/title/actions is provided, matching
 * the legacy behavior exactly.
 */
export function Panel({ icon, title, subtitle, actions, footer, padding = 'md', className, children }) {
  const hasHeader = icon || title || actions
  return (
    <Card
      className={cn(padding === 'sm' && 'p-4', padding === 'lg' && 'p-6', className)}
    >
      {hasHeader && (
        <div className="flex items-start justify-between gap-3 mb-4">
          {(icon || title || subtitle) && (
            <div className="flex items-start gap-3">
              {icon && <div className="mt-0.5 text-accent-neon">{icon}</div>}
              <div>
                {title && <h3 className="font-display text-base font-semibold text-text-primary">{title}</h3>}
                {subtitle && <p className="mt-0.5 text-xs text-text-muted">{subtitle}</p>}
              </div>
            </div>
          )}
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div>{children}</div>
      {footer && <div className="mt-4 pt-4 border-t border-border">{footer}</div>}
    </Card>
  )
}
