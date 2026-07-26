import { Reveal } from '../../../components/motion/reveal'
import { SectionHeading } from '../../../components/ui/section-heading'
import { GlassPanel } from '../../../components/ui/glass-panel'
import { DEV_EXPERIENCE_ITEMS, REPO_URL, DOCS_URL } from '../landing.data'
import { DevConsoleMock } from '../components/ExpansionMockups'
import {
  QuickStartFlow,
  CodeExamplesPanel,
  ApiExplorer,
  SdkShowcase,
  DevArchitectureFlow,
  DocsPreview,
  DevDashboardPreview,
  CliTerminal,
  IntegrationsGrid,
} from '../components/DevPlatform'

/**
 * Developer Experience (Phase 2D). Extends the original preview-card
 * section (kept as the opening "at a glance" panel below) with the full
 * developer-platform story: quick start, code examples, API explorer,
 * SDK showcase, an architecture flow, a docs preview, a dashboard
 * preview, a CLI terminal, and integrations. Nothing here touches
 * blockchain logic, wallet state, hooks, or routing — every widget is a
 * presentation-layer preview built from `landing.data.js`, same as the
 * rest of this page's showcase sections.
 */
export function DeveloperExperience() {
  return (
    <section id="developers" className="landing-showcase dev-platform">
      <div className="landing-shell-wide">
        <SectionHeading
          eyebrow="Build on Arc"
          title="Developer Experience"
          desc="Everything Arc Agent Hub is built with, wrapped up so you can build on top of it instead of starting from a blank contract."
        />

        <div className="landing-showcase-item dev-showcase-layout">
          <div className="landing-showcase-frame" aria-hidden="true">
            <DevConsoleMock />
            <span className="landing-showcase-frame-label">Preview</span>
          </div>
          <div className="dev-grid">
            {DEV_EXPERIENCE_ITEMS.map((item, i) => (
              <Reveal as="div" key={item.title} delay={i * 50}>
                <GlassPanel interactive className="dev-item-card">
                  <span className="dev-item-icon"><item.icon width={16} height={16} /></span>
                  <div className="dev-item-title">{item.title}</div>
                  <p className="dev-item-desc">{item.desc}</p>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Quick Start */}
        <Reveal as="div" className="dev-subsection">
          <h3 className="dev-subheading">Build in minutes</h3>
          <p className="dev-subdesc">Install, configure, connect a wallet, and settle your first mission in native USDC.</p>
          <QuickStartFlow />
        </Reveal>

        {/* Code Examples + API Explorer */}
        <div className="dev-two-col">
          <Reveal as="div" className="dev-subsection">
            <h3 className="dev-subheading">Code examples</h3>
            <p className="dev-subdesc">Real import paths, real registry names — copy, paste, adjust.</p>
            <CodeExamplesPanel />
          </Reveal>

          <Reveal as="div" className="dev-subsection" delay={80}>
            <h3 className="dev-subheading">API Explorer</h3>
            <p className="dev-subdesc">Every endpoint the SDK and CLI call under the hood.</p>
            <ApiExplorer />
          </Reveal>
        </div>

        {/* SDK Showcase */}
        <Reveal as="div" className="dev-subsection">
          <h3 className="dev-subheading">SDKs &amp; tooling</h3>
          <p className="dev-subdesc">Pick a surface — they all talk to the same registries.</p>
          <SdkShowcase />
        </Reveal>

        {/* Architecture + Docs preview */}
        <div className="dev-two-col">
          <Reveal as="div" className="dev-subsection">
            <h3 className="dev-subheading">How it fits together</h3>
            <p className="dev-subdesc">From your code to settlement, in one line.</p>
            <DevArchitectureFlow />
          </Reveal>

          <Reveal as="div" className="dev-subsection" delay={80}>
            <h3 className="dev-subheading">Documentation</h3>
            <p className="dev-subdesc">Guides, references, and tutorials, kept in the repo.</p>
            <DocsPreview />
          </Reveal>
        </div>

        {/* Dashboard + CLI */}
        <div className="dev-two-col">
          <Reveal as="div" className="dev-subsection">
            <h3 className="dev-subheading">Developer dashboard</h3>
            <p className="dev-subdesc">Usage, deployments, and activity at a glance.</p>
            <DevDashboardPreview />
          </Reveal>

          <Reveal as="div" className="dev-subsection" delay={80}>
            <h3 className="dev-subheading">CLI experience</h3>
            <p className="dev-subdesc">Everything above, from a terminal.</p>
            <CliTerminal />
          </Reveal>
        </div>

        {/* Integrations */}
        <Reveal as="div" className="dev-subsection">
          <h3 className="dev-subheading">Integrations</h3>
          <p className="dev-subdesc">The stack this platform is actually built and deployed on.</p>
          <IntegrationsGrid />
        </Reveal>

        <div className="dev-links">
          <a className="btn btn-ghost" href={REPO_URL} target="_blank" rel="noreferrer">View source</a>
          <a className="btn btn-ghost" href={DOCS_URL} target="_blank" rel="noreferrer">Read the docs</a>
        </div>
      </div>
    </section>
  )
}
