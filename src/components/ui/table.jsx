import { cn } from '@/lib/utils'

/**
 * v9 Table shell — same component contract as src/ui/Table.jsx
 * (TableWrap/Table/TableRow/TableSkeletonRows), Tailwind implementation.
 * First consumer: Jobs pages (see docs/migration/05-pages.md, J-1).
 */
export function TableWrap({ className, children, ...props }) {
  return (
    <div
      className={cn('overflow-x-auto rounded-md border border-border bg-bg-card/60', className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function Table({ density = 'comfortable', sticky = false, className, children, ...props }) {
  return (
    <table
      className={cn(
        'w-full border-collapse text-left text-sm text-text-primary',
        '[&_th]:font-medium [&_th]:text-text-secondary [&_th]:text-xs [&_th]:uppercase [&_th]:tracking-wide',
        '[&_th]:border-b [&_th]:border-border [&_td]:border-b [&_td]:border-border',
        density === 'dense' ? '[&_th]:px-3 [&_th]:py-2 [&_td]:px-3 [&_td]:py-2' : '[&_th]:px-4 [&_th]:py-3 [&_td]:px-4 [&_td]:py-3',
        sticky && '[&_thead]:sticky [&_thead]:top-0 [&_thead]:bg-bg-card [&_thead]:z-10',
        className
      )}
      {...props}
    >
      {children}
    </table>
  )
}

export function TableRow({ interactive = false, selected = false, className, children, ...props }) {
  return (
    <tr
      className={cn(
        interactive && 'cursor-pointer hover:bg-bg-elevated/60 transition-colors duration-150',
        selected && 'bg-accent/5',
        className
      )}
      {...props}
    >
      {children}
    </tr>
  )
}

export function TableSkeletonRows({ rows = 3, columns = 4 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r}>
          {Array.from({ length: columns }).map((_, c) => (
            <td key={c} className="px-4 py-3">
              <div
                className={cn('h-3.5 animate-pulse rounded-sm bg-bg-elevated', c === 0 ? 'w-3/5' : 'w-4/5')}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}
