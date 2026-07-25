import { cn } from '@/lib/utils'

/**
 * v9 Skeleton — same prop contract as src/ui/design-system/Skeleton.jsx
 * (variant/width/height/circleSize/className/style). Uses the same
 * `animate-pulse` treatment already established by
 * src/components/ui/table.jsx's `TableSkeletonRows`, for a consistent v9
 * loading language across primitives.
 */
export function Skeleton({ variant = 'rect', width = '100%', height = 16, circleSize, className, style }) {
  const dimStyle =
    variant === 'circle' ? { width: circleSize || height, height: circleSize || height } : { width, height }

  return (
    <div
      className={cn(
        'animate-pulse bg-bg-elevated',
        variant === 'rect' && 'rounded-sm',
        variant === 'text' && 'rounded',
        variant === 'circle' && 'rounded-full',
        className
      )}
      style={{ ...dimStyle, ...style }}
      aria-hidden="true"
    />
  )
}
