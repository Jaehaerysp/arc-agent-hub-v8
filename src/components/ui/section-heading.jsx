import { cn } from '@/lib/utils'

/**
 * v9 SectionHeading — same prop contract as src/ui/SectionHeading.jsx
 * (eyebrow/title/desc/align/className), Tailwind implementation. Values
 * (max-width, margins, eyebrow letter-spacing/color, heading clamp) are
 * ported 1:1 from the legacy `.section-heading` rules in components.css.
 */
export function SectionHeading({ eyebrow, title, desc, align = 'center', className = '' }) {
  return (
    <div
      className={cn(
        'mx-auto mb-10 max-w-[640px] text-center',
        align === 'left' && 'mx-0 mb-7 text-left',
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.08em] text-accent-neon">
          {eyebrow}
        </span>
      )}
      <h2 className="my-3 font-display text-[clamp(24px,3vw,34px)] tracking-[-0.01em] text-text-primary">
        {title}
      </h2>
      {desc && (
        <p className="text-[length:var(--text-md)] leading-[1.6] text-text-secondary">{desc}</p>
      )}
    </div>
  )
}
