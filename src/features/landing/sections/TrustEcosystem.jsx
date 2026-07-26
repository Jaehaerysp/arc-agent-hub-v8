import { Reveal } from '../../../components/motion/reveal'
import { SectionHeading } from '../../../components/ui/section-heading'
import { REPO_URL, DOCS_URL } from '../landing.data'
import {
  BuiltOnArcFlow,
  PlatformHighlightsGrid,
  ReliabilityDashboard,
  SecurityGrid,
  EcosystemGraph,
  OpenSourcePanel,
  CommunityGrid,
  RoadmapTimeline,
  FaqAccordion,
} from '../components/TrustPlatform'

/**
 * Phase 2E — Trust & Ecosystem. Sits after Developer Experience and
 * before Platform Architecture (both untouched — see landing.css header
 * comment for this section). Presentation layer only, same rule as every
 * other landing section: no new on-chain reads/writes, no routing
 * changes, no touched blockchain logic. Built from `landing.data.js`;
 * illustrative metrics are labeled inline (ReliabilityDashboard), and
 * every external link is a real repo/docs URL, never invented.
 */
export function TrustEcosystem() {
  return (
    <section id="trust-ecosystem" className="landing-showcase trust-ecosystem">
      <div className="landing-shell-wide">
        <SectionHeading
          eyebrow="Trust & Ecosystem"
          title="Built for production, not a demo"
          desc="Everything a team evaluating Arc Agent Hub actually asks before they build on it \u2014 in one place."
        />

        {/* Built on Arc */}
        <Reveal as="div" className="dev-subsection">
          <h3 className="dev-subheading">Built on Arc</h3>
          <p className="dev-subdesc">From your code to enterprise-grade settlement, in one connected path.</p>
          <BuiltOnArcFlow />
        </Reveal>

        {/* Platform Highlights */}
        <Reveal as="div" className="dev-subsection">
          <h3 className="dev-subheading">Platform highlights</h3>
          <p className="dev-subdesc">What Arc Agent Hub actually ships with today.</p>
          <PlatformHighlightsGrid />
        </Reveal>

        {/* Reliability + Security */}
        <div className="dev-two-col">
          <Reveal as="div" className="dev-subsection">
            <h3 className="dev-subheading">Reliability dashboard</h3>
            <p className="dev-subdesc">Example operational metrics, presented the way a status page would.</p>
            <ReliabilityDashboard />
          </Reveal>

          <Reveal as="div" className="dev-subsection" delay={80}>
            <h3 className="dev-subheading">Security</h3>
            <p className="dev-subdesc">Architectural approaches this app actually follows \u2014 not certifications it doesn\u2019t have.</p>
            <SecurityGrid />
          </Reveal>
        </div>

        {/* Ecosystem */}
        <Reveal as="div" className="dev-subsection">
          <h3 className="dev-subheading">Ecosystem</h3>
          <p className="dev-subdesc">Every party a mission actually touches, from your code to the applications built on top.</p>
          <EcosystemGraph />
        </Reveal>

        {/* Open Source + Community */}
        <div className="dev-two-col">
          <Reveal as="div" className="dev-subsection">
            <h3 className="dev-subheading">Open source</h3>
            <p className="dev-subdesc">The full stack is public and MIT licensed.</p>
            <OpenSourcePanel />
          </Reveal>

          <Reveal as="div" className="dev-subsection" delay={80}>
            <h3 className="dev-subheading">Community</h3>
            <p className="dev-subdesc">Real links only \u2014 no invented member counts.</p>
            <CommunityGrid />
          </Reveal>
        </div>

        {/* Roadmap */}
        <Reveal as="div" className="dev-subsection">
          <h3 className="dev-subheading">Roadmap</h3>
          <p className="dev-subdesc">Where the project has been, and where it\u2019s headed next.</p>
          <RoadmapTimeline />
        </Reveal>

        {/* FAQ */}
        <Reveal as="div" className="dev-subsection">
          <h3 className="dev-subheading">Frequently asked questions</h3>
          <p className="dev-subdesc">The questions a new builder actually asks first.</p>
          <FaqAccordion />
        </Reveal>

        <div className="dev-links">
          <a className="btn btn-ghost" href={REPO_URL} target="_blank" rel="noreferrer">View source</a>
          <a className="btn btn-ghost" href={DOCS_URL} target="_blank" rel="noreferrer">Read the docs</a>
        </div>
      </div>
    </section>
  )
}
