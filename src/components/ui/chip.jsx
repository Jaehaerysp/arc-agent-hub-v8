import { cn } from '@/lib/utils'

/**
 * v9 Chip — same prop contract as src/ui/design-system/Chip.jsx
 * (selected/disabled/icon/onClick/onRemove/className/children), Tailwind
 * implementation. Distinct from Badge: a Badge communicates a fixed
 * status, a Chip is an interactive/removable pill (filter toggles,
 * category tabs). Renders a <button> when `onClick` is provided,
 * otherwise a plain <span>. First consumer: Wallet Asset Balances
 * category filter (see docs/migration/06-tasks.md, W-1). Broadly
 * reusable for any future filter/tag UI (Jobs, Agents marketplace).
 */
export function Chip({ selected = false, disabled = false, icon, onClick, onRemove, children, className }) {
  const interactive = typeof onClick === 'function'
  const Tag = interactive ? 'button' : 'span'

  const handleRemoveKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onRemove()
    }
  }

  const handleRemoveClick = (event) => {
    event.stopPropagation()
    onRemove()
  }

  return (
    <Tag
      type={interactive ? 'button' : undefined}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold',
        selected ? 'border-border-hover bg-accent/10 text-accent-neon' : 'border-border bg-bg-elevated text-text-secondary',
        interactive && 'cursor-pointer transition-colors duration-150 ease-out hover:border-border-hover hover:text-text-primary',
        interactive && 'focus-visible:outline-2 focus-visible:outline-accent-neon focus-visible:outline-offset-2',
        className
      )}
      onClick={interactive ? onClick : undefined}
      disabled={interactive ? disabled : undefined}
      aria-pressed={interactive ? selected : undefined}
    >
      {icon && <span className="inline-flex items-center">{icon}</span>}
      <span>{children}</span>
      {onRemove && (
        <span
          role="button"
          tabIndex={0}
          className="ml-0.5 grid h-4 w-4 place-items-center rounded-full opacity-70 hover:bg-white/10 hover:opacity-100"
          aria-label="Remove"
          onClick={handleRemoveClick}
          onKeyDown={handleRemoveKeyDown}
        >
          ×
        </span>
      )}
    </Tag>
  )
}
