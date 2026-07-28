import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { GlassPanel } from '@/components/ui/glass-panel'
import { Reveal } from '@/components/motion/reveal'
import { PublicPageShell } from './components/PublicPageShell'
import { PageHero } from './components/PageHero'
import { IconCheck, IconArrowUpRight, IconAlertTriangle } from '../../ui/icons'
import { ROADMAP_COMPLETED, ROADMAP_PLANNED, PLATFORM_VERSION, REPO_URL } from '../landing/landing.data'

export default function RoadmapPage() {
  return (
    <PublicPageShell title="Roadmap">
      <PageHero
        eyebrow="Roadmap"
        title="Where the project is headed"
        description="What's already shipped, what's being considered next, and the limitations we're upfront about in the meantime."
        meta={`Current release ${PLATFORM_VERSION}`}
      />

      <Section spacing="lg">
        <Container size="default">
          <SectionHeading align="left" eyebrow="Shipped" title="Completed" desc="Live in the app today." />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ROADMAP_COMPLETED.map((item, i) => (
              <Reveal as="div" key={item.title} delay={i * 60}>
                <GlassPanel className="flex h-full items-start gap-3 p-5">
                  <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border border-success/30 bg-success/10 text-success">
                    <IconCheck width={15} height={15} />
                  </span>
                  <div>
                    <h3 className="font-display text-[length:var(--text-md)] text-text-primary">{item.title}</h3>
                    <p className="mt-1 text-[length:var(--text-sm)] leading-[1.6] text-text-secondary">{item.desc}</p>
                  </div>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="default">
          <SectionHeading align="left" eyebrow="Candidate directions" title="Planned" desc="Not scheduled or committed — candidate directions for a future release, prioritized from issue-tracker and community feedback." />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ROADMAP_PLANNED.map((item, i) => (
              <Reveal as="div" key={item.title} delay={i * 60}>
                <GlassPanel className="flex h-full items-start gap-3 p-5">
                  <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border border-border bg-bg-elevated text-text-dim">
                    <span className="h-1.5 w-1.5 rounded-full bg-text-dim" />
                  </span>
                  <div>
                    <h3 className="font-display text-[length:var(--text-md)] text-text-primary">{item.title}</h3>
                    <p className="mt-1 text-[length:var(--text-sm)] leading-[1.6] text-text-secondary">{item.desc}</p>
                  </div>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="narrow">
          <GlassPanel className="p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-md border border-warning/30 bg-warning/10 text-warning">
                <IconAlertTriangle width={16} height={16} />
              </span>
              <h2 className="font-display text-[length:var(--text-md)] text-text-primary">Known limitation carried into this release</h2>
            </div>
            <p className="mt-3 text-[length:var(--text-sm)] leading-[1.7] text-text-secondary">
              The Agent Marketplace remains backed by a curated, static catalog rather than live on-chain discovery,
              since the deployed Identity Registry ABI has no function to enumerate registered identities. The Trust
              Center&rsquo;s score and validation data is similarly scoped to this browser&rsquo;s local activity log,
              because neither the Reputation nor the Validation registry ABI exposes a getter to read a value back
              from chain. Both are documented in full detail in the repository&rsquo;s docs.
            </p>
            <a
              href={`${REPO_URL}/blob/main/ROADMAP.md`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm mt-4"
            >
              Read the full roadmap on GitHub <IconArrowUpRight width={14} height={14} />
            </a>
          </GlassPanel>
        </Container>
      </Section>
    </PublicPageShell>
  )
}
