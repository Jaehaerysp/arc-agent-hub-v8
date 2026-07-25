import { cn } from '@/lib/utils'

/**
 * v9 EmptyState — same prop contract as
 * src/ui/design-system/EmptyState.jsx (icon/title/description/action/size).
 */
export function EmptyState({ icon, title, description, action, size = 'md', className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center gap-2',
        size === 'sm' ? 'py-6' : 'py-12',
        className
      )}
    >
      {icon && <div className="text-text-dim mb-1">{icon}</div>}
      {title && <div className="text-sm font-medium text-text-primary">{title}</div>}
      {description && <div className="text-xs text-text-muted max-w-sm">{description}</div>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  )
}
