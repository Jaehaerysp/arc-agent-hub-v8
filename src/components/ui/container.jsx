import { cn } from '@/lib/utils'

/**
 * v9 Container — same prop contract as src/ui/design-system/Container.jsx.
 * `narrow` = reading-width (settings/forms), `wide` = no max-width cap
 * (dashboard grids). Default sits between the two.
 */
export function Container({ as: Tag = 'div', size = 'default', className, children, ...props }) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full px-4 sm:px-6',
        size === 'narrow' && 'max-w-2xl',
        size === 'default' && 'max-w-5xl',
        size === 'wide' && 'max-w-none',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
