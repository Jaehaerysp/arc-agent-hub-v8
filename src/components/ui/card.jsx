import { forwardRef } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

/**
 * v9 premium Card primitive. Plain div by default; pass `animate` to get
 * the standard Motion entrance (see src/components/motion/variants.js).
 * Visual language (glass surface, border, radius, shadow) mirrors
 * GlassCard from the legacy design system so migrated pages don't jump —
 * only the implementation (Tailwind utilities vs. hand-written CSS) changes.
 */
export const Card = forwardRef(function Card({ className, animate = false, ...props }, ref) {
  const Comp = animate ? motion.div : 'div'
  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
      }
    : {}

  return (
    <Comp
      ref={ref}
      className={cn(
        'rounded-md border border-border bg-bg-card/60 backdrop-blur-md',
        'shadow-glow p-5',
        className
      )}
      {...motionProps}
      {...props}
    />
  )
})

export const CardHeader = forwardRef(function CardHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn('flex items-center justify-between gap-2 mb-3', className)} {...props} />
})

export const CardTitle = forwardRef(function CardTitle({ className, ...props }, ref) {
  return (
    <h3
      ref={ref}
      className={cn('font-display text-sm font-medium text-text-secondary', className)}
      {...props}
    />
  )
})

export const CardContent = forwardRef(function CardContent({ className, ...props }, ref) {
  return <div ref={ref} className={cn('text-text-primary', className)} {...props} />
})
