import { cn } from '@/lib/utils'

/**
 * v9 IconButton — same prop contract as
 * src/ui/design-system/IconButton.jsx (variant/size/label/className/
 * children/...props), Tailwind implementation. Square, icon-only action
 * button (table row actions, panel header actions, toolbar controls).
 * `label` is required and used as both `aria-label` and the native
 * tooltip (`title`), since an icon-only control has no visible text for
 * assistive tech or a mouse-hover hint otherwise. First consumer: Bridge
 * NetworkSelector's direction-swap control (see
 * docs/migration/06-tasks.md, BR-1). Broadly reusable for any future
 * toolbar/table action (Jobs, Trust Center, Agents).
 */
export function IconButton({ variant = 'ghost', size = 'md', label, className, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'inline-grid flex-shrink-0 place-items-center rounded-sm border border-transparent',
        'transition-colors duration-150 ease-out active:scale-[0.94]',
        'focus-visible:outline-2 focus-visible:outline-accent-neon focus-visible:outline-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        size === 'sm' && 'h-7 w-7',
        size === 'md' && 'h-9 w-9',
        size === 'lg' && 'h-11 w-11',
        variant === 'ghost' && 'bg-transparent text-text-secondary hover:bg-bg-elevated hover:text-text-primary',
        variant === 'secondary' &&
          'border-border bg-bg-elevated text-text-secondary hover:border-border-hover hover:bg-bg-card',
        variant === 'danger' && 'bg-transparent text-error hover:bg-error/10',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
