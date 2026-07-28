import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { GlassPanel } from '@/components/ui/glass-panel'
import { Badge } from '@/components/ui/badge'
import { Reveal } from '@/components/motion/reveal'
import { PublicPageShell } from './components/PublicPageShell'
import { PageHero } from './components/PageHero'
import { IconArrowUpRight, IconGithub, IconAlertTriangle, IconLock } from '../../ui/icons'
import { SECURITY_PRACTICES, REPO_URL } from '../landing/landing.data'

const SCOPE_IN = [
  'The Arc Agent Hub frontend (src/) — XSS, dependency vulnerabilities, unsafe handling of wallet data, misleading transaction prompts, and similar client-side issues.',
]
const SCOPE_OUT = [
  'The ERC-8004 smart contracts themselves (Identity, Reputation, and Validation registries, ANV token) — these are deployed independently; report contract-level issues to the Arc/Circle team directly.',
  'Issues that require physical access to a user\u2019s device or an already-compromised wallet.',
]

export default function SecurityPage() {
  return (
    <PublicPageShell title="Security">
      <PageHero
        eyebrow="Trust & Safety"
        title="Security"
        description="Arc Agent Hub is a client-side, non-custodial dApp — it never holds private keys or funds itself, and every transaction is signed by your own wallet. Here's how we approach the rest."
      />

      <Section spacing="lg">
        <Container size="default">
          <SectionHeading
            align="left"
            eyebrow="Practices"
            title="How the app is built to protect you"
            desc="Security-relevant design decisions baked into the codebase, not just a policy document."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECURITY_PRACTICES.map((item, i) => (
              <Reveal as="div" key={item.title} delay={i * 60}>
                <GlassPanel className="h-full p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-md border border-border bg-bg-elevated text-accent-neon">
                    <item.icon width={18} height={18} />
                  </span>
                  <h3 className="mt-4 font-display text-[length:var(--text-md)] text-text-primary">{item.title}</h3>
                  <p className="mt-1.5 text-[length:var(--text-sm)] leading-[1.6] text-text-secondary">{item.desc}</p>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="narrow">
          <GlassPanel glow className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md border border-border bg-bg-elevated text-accent-neon">
                  <IconAlertTriangle width={18} height={18} />
                </span>
                <h2 className="font-display text-[length:var(--text-lg)] text-text-primary">Reporting a vulnerability</h2>
              </div>
              <Badge variant="warning" dot={false}>Responsible disclosure</Badge>
            </div>
            <p className="mt-4 text-[length:var(--text-sm)] leading-[1.7] text-text-secondary">
              If you find something that could trick a user into signing a malicious transaction, leak wallet data, or
              allow injection of arbitrary script into the app, please don&rsquo;t open a public issue. Open a private
              security advisory on GitHub, or contact the maintainers directly, with the affected page/component, a
              minimal reproduction, and whether the issue depends on a specific wallet, network, or browser. We aim to
              acknowledge reports within a few days and will credit reporters in the changelog once a fix ships,
              unless you&rsquo;d prefer to stay anonymous.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`${REPO_URL}/security/advisories/new`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
              >
                Report a vulnerability <IconArrowUpRight width={14} height={14} />
              </a>
              <a
                href={`${REPO_URL}/blob/main/SECURITY.md`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <IconGithub width={15} height={15} /> Read the full SECURITY.md
              </a>
            </div>
          </GlassPanel>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="narrow">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <GlassPanel className="p-5">
              <h3 className="font-display text-[length:var(--text-sm)] uppercase tracking-[0.04em] text-text-dim">In scope</h3>
              <ul className="mt-3 space-y-2 text-[length:var(--text-sm)] leading-[1.6] text-text-secondary">
                {SCOPE_IN.map((line) => (
                  <li key={line} className="flex gap-2"><span className="text-success">&bull;</span>{line}</li>
                ))}
              </ul>
            </GlassPanel>
            <GlassPanel className="p-5">
              <h3 className="font-display text-[length:var(--text-sm)] uppercase tracking-[0.04em] text-text-dim">Out of scope</h3>
              <ul className="mt-3 space-y-2 text-[length:var(--text-sm)] leading-[1.6] text-text-secondary">
                {SCOPE_OUT.map((line) => (
                  <li key={line} className="flex gap-2"><span className="text-error">&bull;</span>{line}</li>
                ))}
              </ul>
            </GlassPanel>
          </div>
          <p className="mt-6 flex items-center gap-2 text-center text-[length:var(--text-sm)] text-text-dim">
            <IconLock width={14} height={14} className="flex-shrink-0" />
            Only the latest <code>main</code> branch is actively maintained and receives security fixes. Response
            headers (CSP, HSTS, and more) are documented in full in SECURITY.md.
          </p>
        </Container>
      </Section>
    </PublicPageShell>
  )
}
