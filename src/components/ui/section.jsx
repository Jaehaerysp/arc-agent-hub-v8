import { cn } from '@/lib/utils'

/**
 * v9 Section — same prop contract as src/ui/design-system/Section.jsx.
 * Spacing values match tokens.css exactly: sm=--space-6 (24px),
 * md=--space-7 (28px), lg=--space-8 (32px).
 */
export function Section({ as: Tag = 'section', spacing = 'md', divider = false, className, children, ...props }) {
  return (
    <Tag
      className={cn(
        spacing === 'sm' && 'mb-6',
        spacing === 'md' && 'mb-7',
        spacing === 'lg' && 'mb-8',
        className
      )}
      {...props}
    >
      {children}
      {divider && <hr className="mt-6 border-border" />}
    </Tag>
  )
}
