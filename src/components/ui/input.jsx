import { cn } from '@/lib/utils'

/**
 * v9 form field primitives — same prop contracts as
 * src/ui/design-system/Input.jsx (`FieldGroup`/`Input`/`Textarea`),
 * Tailwind implementation. `FieldGroup` is the shared label/hint/error
 * wrapper; `Input`/`Textarea` are the bare controls, usable standalone or
 * nested inside a `FieldGroup`. Sizing/color values are ported 1:1 from
 * `.ds-field-group`/`.ds-input`/`.ds-textarea` (10px vertical padding,
 * `--space-3` horizontal, `rounded-sm`, `border-error`+`bg-error/10` on
 * error). First consumer: Bridge Form (see docs/migration/06-tasks.md,
 * BR-1). Broadly reusable for any future form (Transfer, Payments, Swap).
 */
export function FieldGroup({ label, hint, error, required = false, children, className }) {
  return (
    <div className={cn('mb-4 flex flex-col gap-1.5', className)}>
      {label && (
        <label className="flex items-center gap-2 text-sm font-semibold text-text-secondary">
          {label}
          {required && (
            <span className="text-error" aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </label>
      )}
      {children}
      {error ? (
        <span className="text-xs text-error" role="alert">
          {error}
        </span>
      ) : (
        hint && <span className="text-xs text-text-dim">{hint}</span>
      )}
    </div>
  )
}

const controlBaseClasses =
  'w-full rounded-sm border border-border bg-bg-elevated px-3 py-2.5 font-body text-sm text-text-primary ' +
  'transition-colors duration-150 ease-out placeholder:text-text-muted ' +
  'hover:border-border-hover focus:border-accent focus:bg-bg-card focus:outline-none ' +
  'focus-visible:outline-2 focus-visible:outline-accent-neon focus-visible:outline-offset-2 ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

export function Input({ error = false, className, ...props }) {
  return (
    <input
      className={cn(controlBaseClasses, error && 'border-error bg-error/10', className)}
      {...props}
    />
  )
}

export function Textarea({ error = false, className, ...props }) {
  return (
    <textarea
      className={cn(controlBaseClasses, 'min-h-[80px] resize-y', error && 'border-error bg-error/10', className)}
      {...props}
    />
  )
}
