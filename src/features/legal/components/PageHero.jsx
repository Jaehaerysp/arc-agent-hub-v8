import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'

/**
 * Header block shared by every trust/legal page — eyebrow + title +
 * one-line description, with an optional "Last updated" / version badge
 * for the pages where that matters (Privacy, Terms, Disclaimer, Changelog).
 */
export function PageHero({ eyebrow, title, description, meta }) {
  return (
    <Section as="header" spacing="lg" className="legal-hero">
      <Container size="default">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] uppercase text-accent-neon">
            {eyebrow}
          </span>
        )}
        <h1 className="my-3 font-display text-[clamp(30px,4.5vw,48px)] tracking-[-0.01em] text-text-primary">
          {title}
        </h1>
        {description && (
          <p className="max-w-[62ch] text-[length:var(--text-md)] leading-[1.6] text-text-secondary">
            {description}
          </p>
        )}
        {meta && (
          <div className="mt-5">
            <Badge variant="accent" dot={false}>{meta}</Badge>
          </div>
        )}
      </Container>
    </Section>
  )
}
