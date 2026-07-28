import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { GlassPanel } from '@/components/ui/glass-panel'

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

/**
 * Renders a `sections` array (see legal.data.js — { heading, blocks: [{type:'p'|'ul', ...}] })
 * as long-form legal prose inside a single glass panel, with anchorable
 * headings so the Contact/other pages can deep-link to a specific clause.
 */
export function LegalProse({ sections }) {
  return (
    <Section spacing="lg">
      <Container size="narrow">
        <GlassPanel as="article" className="legal-prose p-6 sm:p-9">
          {sections.map((section) => {
            const id = slugify(section.heading)
            return (
              <section key={id} id={id} className="legal-prose-section">
                <h2>
                  <a href={`#${id}`} className="legal-prose-anchor">{section.heading}</a>
                </h2>
                {section.blocks.map((block, i) =>
                  block.type === 'ul' ? (
                    <ul key={i}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>{block.text}</p>
                  )
                )}
              </section>
            )
          })}
        </GlassPanel>
      </Container>
    </Section>
  )
}
