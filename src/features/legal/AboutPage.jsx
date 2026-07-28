import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { GlassPanel } from '@/components/ui/glass-panel'
import { Badge } from '@/components/ui/badge'
import { Reveal } from '@/components/motion/reveal'
import { PublicPageShell } from './components/PublicPageShell'
import { PageHero } from './components/PageHero'
import { AnimatedCounter } from '../../ui/AnimatedCounter'
import { IconArrowRight, IconGithub, IconArrowUpRight } from '../../ui/icons'
import {
  MISSION_QUOTE,
  BUILT_ON_ARC_FLOW,
  BUILT_ON_ARC_TAGLINE,
  PLATFORM_HIGHLIGHTS,
  ECOSYSTEM_NODES,
  BUILT_WITH,
  RELIABILITY_METRICS,
  RELIABILITY_METRICS_NOTE,
  BRAND_NOTICE,
  LICENSE_NAME,
  PLATFORM_VERSION,
  REPO_URL,
  DOCS_URL,
} from '../landing/landing.data'

export default function AboutPage() {
  return (
    <PublicPageShell title="About">
      <PageHero
        eyebrow="About"
        title="About Arc Agent Hub"
        description="A reference implementation of ERC-8004 agent identity, reputation, and validation you can actually read, run, and verify on-chain — not just a pitch deck."
        meta={`${PLATFORM_VERSION} \u00b7 ${LICENSE_NAME} licensed \u00b7 open source`}
      />

      <Section spacing="lg">
        <Container size="narrow">
          <GlassPanel glow className="p-6 sm:p-8">
            <p className="font-serif text-[length:var(--text-lg)] italic leading-[1.6] text-text-primary">
              &ldquo;{MISSION_QUOTE}&rdquo;
            </p>
          </GlassPanel>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="default">
          <SectionHeading align="left" eyebrow="Architecture" title="Built on Arc" desc={BUILT_ON_ARC_TAGLINE} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BUILT_ON_ARC_FLOW.map((step, i) => (
              <Reveal as="div" key={step.key} delay={i * 60}>
                <GlassPanel className="h-full p-5">
                  <span className="font-mono text-xs text-text-dim">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 font-display text-[length:var(--text-md)] text-text-primary">{step.title}</h3>
                  <p className="mt-1.5 text-[length:var(--text-sm)] leading-[1.6] text-text-secondary">{step.desc}</p>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="default">
          <SectionHeading
            align="left"
            eyebrow="Highlights"
            title="What the platform does today"
            desc="Every item below ships in the connected app — not a roadmap promise."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLATFORM_HIGHLIGHTS.map((item, i) => (
              <Reveal as="div" key={item.key} delay={i * 40}>
                <GlassPanel className="h-full p-5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="grid h-9 w-9 place-items-center rounded-md border border-border bg-bg-elevated text-accent-neon">
                      <item.icon width={16} height={16} />
                    </span>
                    <Badge variant="success" size="sm">{item.status}</Badge>
                  </div>
                  <h3 className="mt-3 font-display text-[length:var(--text-base)] text-text-primary">{item.title}</h3>
                  <p className="mt-1 text-[length:var(--text-xs)] leading-[1.6] text-text-secondary">{item.desc}</p>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="default">
          <SectionHeading
            align="left"
            eyebrow="Ecosystem"
            title="How it all connects"
            desc="The pieces a developer, agent, or application actually touches when building on Arc Agent Hub."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_NODES.map((node, i) => (
              <Reveal as="div" key={node.key} delay={i * 40}>
                <GlassPanel className="flex h-full items-start gap-3 p-5">
                  <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-md border border-border bg-bg-elevated text-accent-neon">
                    <node.icon width={16} height={16} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[length:var(--text-base)] text-text-primary">{node.title}</h3>
                    <p className="mt-1 text-[length:var(--text-xs)] leading-[1.6] text-text-secondary">{node.desc}</p>
                  </div>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="default">
          <SectionHeading align="left" eyebrow="At a glance" title="Platform snapshot" desc={RELIABILITY_METRICS_NOTE} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {RELIABILITY_METRICS.map((metric) => (
              <GlassPanel key={metric.key} className="p-4 text-center">
                <span className="mx-auto grid h-8 w-8 place-items-center rounded-md border border-border bg-bg-elevated text-accent-neon">
                  <metric.icon width={14} height={14} />
                </span>
                <div className="mt-2 font-display text-[length:var(--text-lg)] text-text-primary">
                  <AnimatedCounter value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
                </div>
                <div className="mt-1 text-[length:var(--text-2xs)] leading-[1.4] text-text-dim">{metric.label}</div>
              </GlassPanel>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="narrow">
          <SectionHeading eyebrow="Stack" title="Built with" />
          <div className="flex flex-wrap justify-center gap-3">
            {BUILT_WITH.map((tech) => (
              <span key={tech} className="rounded-full border border-border bg-bg-elevated px-3.5 py-1.5 text-[length:var(--text-sm)] text-text-secondary">
                {tech}
              </span>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="narrow">
          <GlassPanel className="p-6 text-center">
            <p className="text-[length:var(--text-sm)] leading-[1.7] text-text-dim">{BRAND_NOTICE}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                Launch App <IconArrowRight width={14} height={14} />
              </Link>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                <IconGithub width={15} height={15} /> View source
              </a>
              <a href={DOCS_URL} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                Documentation <IconArrowUpRight width={14} height={14} />
              </a>
            </div>
          </GlassPanel>
        </Container>
      </Section>
    </PublicPageShell>
  )
}
