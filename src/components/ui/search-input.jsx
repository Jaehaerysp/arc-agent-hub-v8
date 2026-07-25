import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * v9 SearchInput — same prop contract as
 * src/ui/design-system/SearchInput.jsx (value/onChange/onClear/
 * placeholder/shortcut/className/...props), Tailwind implementation.
 * Icon-prefixed field with a clear ("×") button once there's a value,
 * or the optional `shortcut` hint when empty — never both at once,
 * matching the legacy behavior exactly. First consumer: Wallet Asset
 * Balances search (see docs/migration/06-tasks.md, W-1). Broadly
 * reusable for any future page needing a filter/search field (Jobs,
 * Agents marketplace, Trust Center).
 */
export function SearchInput({ value, onChange, onClear, placeholder = 'Search…', shortcut, className, ...props }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-sm border border-border bg-bg-elevated px-3',
        'transition-colors duration-150 ease-out hover:border-border-hover',
        'focus-within:border-accent focus-within:bg-bg-card',
        className
      )}
    >
      <Search className="h-4 w-4 flex-shrink-0 text-text-muted" aria-hidden="true" />
      <input
        type="search"
        className={cn(
          'min-w-0 flex-1 border-none bg-transparent py-2.5 font-body text-sm text-text-primary',
          'outline-none placeholder:text-text-muted',
          '[&::-webkit-search-cancel-button]:hidden'
        )}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={placeholder}
        {...props}
      />
      {value ? (
        <button
          type="button"
          className="grid h-[22px] w-[22px] flex-shrink-0 place-items-center rounded-full text-text-muted hover:bg-bg-card hover:text-text-primary"
          aria-label="Clear search"
          onClick={onClear}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : (
        shortcut && (
          <span
            className="flex-shrink-0 rounded-[5px] border border-border px-1.5 py-px font-mono text-[10px] text-text-dim"
            aria-hidden="true"
          >
            {shortcut}
          </span>
        )
      )}
    </div>
  )
}
