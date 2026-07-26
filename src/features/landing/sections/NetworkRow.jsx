import { Reveal } from '../../../components/motion/reveal'
import { NETWORK_ROW } from '../landing.data'

/**
 * NetworkRow — "Built for a multi-chain future" strip. Built directly from
 * BRIDGE_NETWORKS (src/chains/bridgeNetworks.js) plus Arc itself, so it can
 * never list a network the Bridge Center doesn't actually support — and the
 * one entry marked "Coming Soon" (Solana Devnet) matches the code comment
 * that bridging to/from it is intentionally disabled in the UI today.
 */
export function NetworkRow() {
  return (
    <section className="landing-network-row-section" aria-label="Supported networks">
      <div className="landing-shell">
        <p className="landing-network-row-title">Built for a multi-chain future</p>
        <div className="landing-network-row">
          {NETWORK_ROW.map((n, i) => (
            <Reveal as="div" className="landing-network-chip" key={n.name} delay={i * 40}>
              <span className="landing-network-chip-dot" aria-hidden="true" />
              <span>{n.name}</span>
              {n.tag && <span className="landing-network-chip-tag">{n.tag}</span>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
