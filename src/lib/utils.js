import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Standard shadcn/ui class-merge helper. Combines conditional class logic
 * (clsx) with Tailwind-aware de-duplication (tailwind-merge) so later
 * classes correctly override earlier ones (e.g. `cn('px-2', props.className)`).
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
