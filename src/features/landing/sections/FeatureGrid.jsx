import { Link } from 'react-router-dom'
import { Reveal } from '../../../components/motion/reveal'
import { GlassPanel } from '../../../components/ui/glass-panel'
import { SectionHeading } from '../../../components/ui/section-heading'
import { IconArrowRight } from '../../../ui/icons'
import { FEATURE_GRID } from '../landing.data'

/**
 * FeatureGrid — the "everything you need" 2x3 module grid. Every card links
 * to a real route in src/app/App.jsx (see FEATURE_GRID in landing.data.js);
 * nothing here is a placeholder tile for a page that doesn't exist yet.
 */
export function FeatureGrid() {
  return (
    <section id="features" className="landing-section">
      <div className="landing-shell">
        <SectionHeading
          eyebrow="Platform capabilities"
          title="Everything you need to build AI Agents onchain"
          desc="Six connected modules \u2014 each one a real route into the app, not a preview mockup."
        />

        <div className="landing-feature-grid">
          {FEATURE_GRID.map((f, i) => (
            <Reveal as="div" key={f.title} delay={i * 60}>
              <Link to={f.href} className="landing-feature-card-link">
                <GlassPanel interactive className="landing-feature-card">
                  <span className="landing-feature-icon">
                    <f.icon width={20} height={20} />
                  </span>
                  <div className="landing-feature-title">{f.title}</div>
                  <p className="landing-feature-desc">{f.desc}</p>
                  <span className="landing-feature-arrow" aria-hidden="true">
                    <IconArrowRight width={14} height={14} />
                  </span>
                </GlassPanel>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="landing-feature-cta">
          <Link to="/dashboard" className="btn btn-primary btn-lg landing-btn-layered">
            Launch App Now
          </Link>
        </div>
      </div>
    </section>
  )
}
