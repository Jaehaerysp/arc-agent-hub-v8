import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../ui/design-system/motion'

/**
 * Phase 2C — "Live Product Experience" primitives. Three small hooks that
 * drive continuous, illustrative motion (a settlement step advancing, a
 * balance nudging, a clock ticking) the same way useTypewriterLoop already
 * does for the search placeholder: a single self-cleaning timer, paused
 * under prefers-reduced-motion, and paused via `active` when the caller
 * knows the surface is off screen (see usePreviewCard's `onScreen`).
 * Nothing here reads or writes real wallet/contract state — nothing in
 * ProductWindows.jsx does — these only animate the illustrative numbers
 * that already lived in that file.
 */

/**
 * Cycles an integer index 0..length-1 on a fixed interval, e.g. to drive
 * a WindowTimeline's `activeIndex` or a bridge settlement step forward.
 * Holds at `initial` (does not cycle) when reduced motion is on, `active`
 * is false, or there's nothing to cycle between.
 */
export function useCyclicIndex(length, { interval = 2600, active = true, initial = 0 } = {}) {
  const [index, setIndex] = useState(initial)
  const reduced = useRef(prefersReducedMotion())

  useEffect(() => {
    if (reduced.current || !active || length <= 1) {
      setIndex(initial)
      return undefined
    }
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % length)
    }, interval)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, interval, active])

  return reduced.current ? initial : index
}

/**
 * Slow numeric "random walk" — nudges `base` by small steps within
 * [min, max] on an interval, so a balance/metric reads as live without
 * ever jumping or counting down to zero. Resets to `base` whenever `base`
 * itself changes. Returns `base` unchanged under reduced motion or when
 * `active` is false.
 */
export function useTickingValue(base, { step = 0.4, interval = 2200, active = true, min = -Infinity, max = Infinity } = {}) {
  const [value, setValue] = useState(base)
  const reduced = useRef(prefersReducedMotion())

  useEffect(() => {
    setValue(base)
  }, [base])

  useEffect(() => {
    if (reduced.current || !active) return undefined
    const id = setInterval(() => {
      setValue((prev) => {
        const delta = (Math.random() * 2 - 1) * step
        return Math.min(max, Math.max(min, prev + delta))
      })
    }, interval)
    return () => clearInterval(id)
  }, [step, interval, active, min, max])

  return reduced.current ? base : value
}

/**
 * Ticking wall-clock string (`HH:MM:SS`) for OSWindow's status bar. Static
 * under reduced motion (renders once, never re-ticks) so the "live"
 * chrome doesn't itself become a distraction the OS-level preference
 * asked to avoid.
 */
export function useLiveClock({ active = true } = {}) {
  const reduced = useRef(prefersReducedMotion())
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    if (reduced.current || !active) return undefined
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [active])

  return now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}
