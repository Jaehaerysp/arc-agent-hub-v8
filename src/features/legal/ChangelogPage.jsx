import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { GlassPanel } from '@/components/ui/glass-panel'
import { Badge } from '@/components/ui/badge'
import { Reveal } from '@/components/motion/reveal'
import { PublicPageShell } from './components/PublicPageShell'
import { PageHero } from './components/PageHero'
import { IconArrowUpRight, IconGithub } from '../../ui/icons'
import { CHANGELOG_ENTRIES } from './legal.data'
import { REPO_URL, PLATFORM_VERSION } from '../landing/landing.data'

export default function ChangelogPage() {
  return (
    <PublicPageShell title="Changelog">
      <PageHero
        eyebrow="Changelog"
        title="Changelog"
        description="A condensed, honest summary of what's shipped release by release. For the full itemized diff, see CHANGELOG.md on GitHub."
        meta={`Current release ${PLATFORM_VERSION}`}
      />

      <Section spacing="lg">
        <Container size="narrow">
          <div className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
            {CHANGELOG_ENTRIES.map((entry, i) => (
              <Reveal as="div" key={entry.version} delay={i * 60} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg-base bg-accent-neon sm:-left-[39px]" />
                <GlassPanel className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-[length:var(--text-lg)] text-text-primary">{entry.version}</h2>
                    {entry.label && <Badge variant="accent" dot={false} size="sm">{entry.label}</Badge>}
                  </div>
                  <p className="mt-1 text-[length:var(--text-sm)] font-medium text-text-secondary">{entry.title}</p>
                  <ul className="mt-3 space-y-2 text-[length:var(--text-sm)] leading-[1.6] text-text-secondary">
                    {entry.items.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="mt-[3px] flex-shrink-0 text-text-dim">&bull;</span>
                        {line}
                      </li>
                    ))}
                  </ul>
                </GlassPanel>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href={`${REPO_URL}/blob/main/CHANGELOG.md`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <IconGithub width={15} height={15} /> Full changelog on GitHub <IconArrowUpRight width={14} height={14} />
            </a>
          </div>
        </Container>
      </Section>
    </PublicPageShell>
  )
}
