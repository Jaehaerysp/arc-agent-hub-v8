import { motion, useReducedMotion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1]

/**
 * v9 premium Reveal — Motion replacement for src/ui/Reveal.jsx.
 *
 * Same prop contract (as/delay/className/once/children) so swapping the
 * import is a low-diff change, but the scroll-triggered fade/rise is
 * implemented with Motion's `whileInView` instead of a hand-rolled
 * IntersectionObserver + CSS transition class. Offset/duration/ease match
 * the legacy `.reveal` CSS (translateY(18px), 0.6s, var(--ease-out)) so a
 * migrated section doesn't change pacing next to an unmigrated one.
 *
 * `useReducedMotion` is honored directly (Motion skips the animation and
 * renders the settled state), matching the legacy component's
 * prefers-reduced-motion behavior.
 */
export function Reveal({
  as = 'div',
  delay = 0,
  className = '',
  once = true,
  children,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  if (shouldReduceMotion) {
    const Tag = as
    return (
      <Tag className={className} {...props}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, ease: EASE, delay: delay / 1000 }}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
