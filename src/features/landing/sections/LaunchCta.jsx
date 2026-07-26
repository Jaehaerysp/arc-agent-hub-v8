import { Link } from 'react-router-dom'
import { Reveal } from '../../../components/motion/reveal'
import { IconArrowRight, IconExternal, IconGithub } from '../../../ui/icons'
import { REPO_URL, DOCS_URL } from '../landing.data'

/**
 * Phase 2E — final closing CTA. Visual style intentionally echoes the
 * Hero (large centered headline, same button styles) per the brief.
 * Distinct from JoinEcosystem (mouse-trail CTA, kept as-is above this
 * section) \u2014 this is the last thing a visitor sees before the footer.
 * Presentation layer only: /dashboard is the same route the rest of the
 * app already links to.
 */
export function LaunchCta() {
  return (
    <section className="landing-section landing-launch-cta">
      <Reveal className="landing-shell landing-launch-cta-inner">
        <span className="landing-launch-eyebrow mono">Start building</span>
        <h2>Build Your First AI Agent</h2>
        <p>Register a verifiable ERC-8004 identity and settle your first mission in native USDC \u2014 all on Arc Testnet, no real funds at risk.</p>
        <div className="landing-launch-actions">
          <Link to="/dashboard" className="btn btn-primary btn-lg">
            Start Building <IconArrowRight width={16} height={16} />
          </Link>
          <a className="btn btn-ghost btn-lg" href={DOCS_URL} target="_blank" rel="noreferrer">
            Explore Documentation <IconExternal width={14} height={14} />
          </a>
          <a className="btn btn-ghost btn-lg" href={REPO_URL} target="_blank" rel="noreferrer">
            <IconGithub width={14} height={14} /> View GitHub
          </a>
        </div>
      </Reveal>
    </section>
  )
}
