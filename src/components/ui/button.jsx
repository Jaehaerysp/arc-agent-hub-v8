import { forwardRef } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * v9 premium Button primitive (Tailwind + cva).
 *
 * This is intentionally a NEW component, not an edit of src/ui/Button.jsx
 * or src/ui/design-system/Button.jsx. Those stay exactly as-is and keep
 * powering every unmigrated page. Import THIS one only in newly-built or
 * explicitly migrated components — see docs/migration/06-tasks.md for the
 * page-by-page cutover checklist.
 *
 * Colors/radius/shadows all resolve through the brand theme tokens mapped
 * in src/styles/tailwind-theme.css, so this never introduces a second,
 * drifting palette.
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ' +
    'transition-colors duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 ' +
    'focus-visible:outline-2 focus-visible:outline-accent-neon focus-visible:outline-offset-2',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-br from-accent to-accent-2 text-white shadow-glow hover:shadow-glow-hover hover:-translate-y-px',
        secondary:
          'bg-bg-card text-text-primary border border-border hover:border-border-hover',
        ghost: 'bg-transparent text-text-secondary border border-transparent hover:border-border-hover hover:text-text-primary',
        danger: 'bg-error/10 text-error border border-error/30 hover:bg-error/20',
        success: 'bg-success/10 text-success border border-success/30 hover:bg-success/20',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4',
        lg: 'h-12 px-6 text-base rounded-lg',
        icon: 'h-10 w-10 p-0',
      },
      block: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export const Button = forwardRef(function Button(
  { className, variant, size, block, loading = false, disabled, children, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, block }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <span
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  )
})

export { buttonVariants }
