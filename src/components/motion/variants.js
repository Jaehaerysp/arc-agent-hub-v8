/**
 * Shared Motion (motion/react) variants for the v9 premium UI layer.
 * Durations/easings are pulled from the same values as
 * src/styles/tokens.css (--duration-*, --ease-*) so animated components
 * built with Motion feel identical in pacing to the legacy CSS-transition
 * components they sit next to.
 */
export const fadeInUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 8 },
  transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
}

export const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.05 },
  },
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.15, ease: [0.16, 1, 0.3, 1] },
}
