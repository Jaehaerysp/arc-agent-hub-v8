/**
 * v7 Premium Design System — GlassCard.
 *
 * The base elevated glass surface every other card component
 * (MetricCard, Panel, HeroCard, FeatureCard) is built on, per the
 * Blueprint's Cards rule: "all cards share the same elevation and radius
 * language; they differ in content density and typographic emphasis,
 * not in structural shape."
 */
export function GlassCard({
  as: Tag = 'div',
  padding = 'md',
  interactive = false,
  glow = false,
  strong = false,
  // Opt-in evolution-pass props. tier: 'light' | 'medium' (default,
  // unchanged) | 'heavy'. edge: adds the lit top-edge sheen. Omitting
  // both reproduces the exact prior markup/behavior.
  tier = 'medium',
  edge = false,
  className = '',
  children,
  ...props
}) {
  const cls = [
    'ds-glass-card',
    `ds-glass-card-pad-${padding}`,
    interactive ? 'is-interactive' : '',
    glow ? 'has-glow' : '',
    strong ? 'is-strong' : '',
    tier !== 'medium' ? `ds-glass-${tier}` : '',
    edge ? 'has-edge' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={cls} {...props}>
      {children}
    </Tag>
  )
}
