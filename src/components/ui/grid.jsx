import { cn } from '@/lib/utils'

/**
 * v9 Grid — same prop contract as src/ui/design-system/Grid.jsx. Pass
 * `columns` (1-4) for a fixed, breakpoint-aware column count (collapses
 * toward 1 column on narrow viewports, matching the legacy `.ds-grid-cols-*`
 * breakpoints at 1024px/640px), or `minColWidth` (e.g. `"240px"`) for an
 * auto-fill grid that fits as many columns as space allows.
 */
const GAP = { sm: 'gap-3', md: 'gap-4', lg: 'gap-6' }

const COLS = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

export function Grid({ as: Tag = 'div', columns = 3, minColWidth, gap = 'md', className, children, ...props }) {
  const style = minColWidth ? { gridTemplateColumns: `repeat(auto-fill, minmax(${minColWidth}, 1fr))` } : undefined

  return (
    <Tag className={cn('grid', GAP[gap], !minColWidth && COLS[columns], className)} style={style} {...props}>
      {children}
    </Tag>
  )
}
