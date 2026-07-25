import { useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * v9 Tabs — same prop contract and keyboard behavior as
 * src/ui/design-system/Tabs.jsx: roving tabindex, Arrow/Home/End
 * navigation, aria-controls/aria-labelledby wiring to a matching
 * TabPanel. `tabs` is `[{ id, label, icon? }]`.
 */
export function Tabs({ tabs, active, onChange, className }) {
  const triggerRefs = useRef([])

  const handleKeyDown = (event, index) => {
    let nextIndex = null
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = tabs.length - 1

    if (nextIndex !== null) {
      event.preventDefault()
      onChange(tabs[nextIndex].id)
      triggerRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div className={cn('flex flex-wrap gap-1 border-b border-border', className)} role="tablist">
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          ref={(el) => {
            triggerRefs.current[index] = el
          }}
          id={`v9-tab-${tab.id}`}
          role="tab"
          type="button"
          aria-selected={active === tab.id}
          aria-controls={`v9-tabpanel-${tab.id}`}
          tabIndex={active === tab.id ? 0 : -1}
          onClick={() => onChange(tab.id)}
          onKeyDown={(event) => handleKeyDown(event, index)}
          className={cn(
            'inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors duration-150',
            active === tab.id
              ? 'border-accent-neon text-text-primary'
              : 'border-transparent text-text-muted hover:text-text-secondary'
          )}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export function TabPanel({ id, active, children, className }) {
  if (active !== id) return null
  return (
    <div
      id={`v9-tabpanel-${id}`}
      role="tabpanel"
      aria-labelledby={`v9-tab-${id}`}
      className={cn('pt-5', className)}
    >
      {children}
    </div>
  )
}
