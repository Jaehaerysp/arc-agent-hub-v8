import { cn } from '@/lib/utils'

/**
 * v9 Select — same prop contract as src/ui/design-system/Select.jsx
 * (error/className/children/...props), Tailwind implementation. Wraps a
 * native `<select>` (kept native for full keyboard/assistive-tech
 * support) with the shared premium chrome and a custom chevron glyph,
 * matching `.ds-select-wrap`/`.ds-select`/`.ds-select-chevron` exactly.
 * First consumer: Bridge NetworkSelector/AssetSelector (see
 * docs/migration/06-tasks.md, BR-1). Broadly reusable for any future
 * form (Transfer, Payments, Swap, Settings).
 */
export function Select({ error = false, className, children, ...props }) {
  return (
    <div className="relative block">
      <select
        className={cn(
          'w-full appearance-none rounded-sm border border-border bg-bg-elevated py-2.5 pl-3 pr-8',
          'font-body text-sm text-text-primary transition-colors duration-150 ease-out cursor-pointer',
          'hover:border-border-hover focus:border-accent focus:bg-bg-card focus:outline-none',
          'focus-visible:outline-2 focus-visible:outline-accent-neon focus-visible:outline-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-error bg-error/10',
          className
        )}
        {...props}
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-muted"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  )
}
