import { cn } from '@/lib/utils'

/**
 * v9 GlassPanel — same prop contract as src/ui/GlassPanel.jsx
 * (as/glow/interactive/strong/className/children), Tailwind implementation.
 *
 * Legacy `.glass-panel` has no direct opacity token in tailwind-theme.css
 * (`--bg-glass` / `--bg-glass-strong` aren't mapped), so this mirrors the
 * same approach as `src/components/ui/card.jsx` — `bg-bg-card` with an
 * alpha modifier (60% default / 85% for `strong`, matching the legacy
 * rgba alpha values exactly) instead of introducing a second token.
 */
export function GlassPanel({
  as: Tag = 'div',
  glow = false,
  interactive = false,
  strong = false,
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        'rounded-lg border border-border backdrop-blur-md',
        strong ? 'bg-bg-card/85' : 'bg-bg-card/60',
        glow && 'shadow-glow',
        interactive &&
          'transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-border-hover hover:shadow-glow-hover',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
