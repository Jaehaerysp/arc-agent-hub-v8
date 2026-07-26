import { Reveal } from '../../../components/motion/reveal'
import { SectionHeading } from '../../../components/ui/section-heading'
import { HOW_IT_WORKS } from '../landing.data'

/**
 * HowItWorks — the 4-step Create -> Connect -> Deploy -> Earn flow. Mirrors
 * the actual sequence a new agent goes through in the connected app
 * (register identity, connect wallet, go live, transact/earn), not an
 * invented onboarding narrative.
 */
export function HowItWorks() {
  return (
    <section className="landing-section">
      <div className="landing-shell">
        <SectionHeading eyebrow="Getting started" title="How Arc Agent Hub Works" />

        <div className="landing-steps">
          {HOW_IT_WORKS.map((s, i) => (
            <Reveal as="div" className="landing-step" key={s.step} delay={i * 90}>
              <div className="landing-step-icon-wrap">
                <span className="landing-step-num">{s.step}</span>
                <span className="landing-step-icon">
                  <s.icon width={18} height={18} />
                </span>
              </div>
              <div className="landing-step-title">{s.title}</div>
              <p className="landing-step-desc">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
