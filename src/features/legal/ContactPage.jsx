import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { GlassPanel } from '@/components/ui/glass-panel'
import { Reveal } from '@/components/motion/reveal'
import { PublicPageShell } from './components/PublicPageShell'
import { PageHero } from './components/PageHero'
import { IconArrowUpRight, IconShield } from '../../ui/icons'
import { COMMUNITY_LINKS, REPO_URL } from '../landing/landing.data'

export default function ContactPage() {
  return (
    <PublicPageShell title="Contact">
      <PageHero
        eyebrow="Get in touch"
        title="Contact"
        description="Arc Agent Hub is maintained in the open on GitHub — there's no separate support desk. These are the real channels the maintainers actually watch."
      />

      <Section spacing="lg">
        <Container size="default">
          <SectionHeading
            align="left"
            eyebrow="Channels"
            title="Where to reach the project"
            desc="Pick the channel that matches what you need — general questions and bugs go to Issues, open-ended discussion goes to Discussions, and anything sensitive goes to a private Security Advisory."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {COMMUNITY_LINKS.map((link, i) => (
              <Reveal as="div" key={link.key} delay={i * 60}>
                <GlassPanel
                  as="a"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  interactive
                  className="flex items-start gap-4 p-5"
                >
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-md border border-border bg-bg-elevated text-accent-neon">
                    <link.icon width={18} height={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 font-display text-[length:var(--text-md)] text-text-primary">
                      {link.title}
                      <IconArrowUpRight width={14} height={14} className="text-text-dim" />
                    </span>
                  </span>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="narrow">
          <GlassPanel glow className="flex flex-wrap items-start gap-4 p-6">
            <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-md border border-error/30 bg-error/10 text-error">
              <IconShield width={18} height={18} />
            </span>
            <div className="min-w-[240px] flex-1">
              <h3 className="font-display text-[length:var(--text-md)] text-text-primary">Found a security issue?</h3>
              <p className="mt-1 text-[length:var(--text-sm)] leading-[1.6] text-text-secondary">
                Please don&rsquo;t open a public issue. Use a private GitHub Security Advisory instead, or read the
                full policy on the Security page — it covers what&rsquo;s in scope and what to include in a report.
              </p>
              <a
                href={`${REPO_URL}/security/advisories/new`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm mt-3"
              >
                Report privately on GitHub <IconArrowUpRight width={14} height={14} />
              </a>
            </div>
          </GlassPanel>

          <p className="mt-8 text-center text-[length:var(--text-sm)] leading-[1.6] text-text-dim">
            Arc Agent Hub is an independent open-source project built on Arc Network — it is not an official Arc or
            Circle product. Contract-level (Arc/Circle) issues should be reported to those teams directly rather than
            through this project.
          </p>
        </Container>
      </Section>
    </PublicPageShell>
  )
}
