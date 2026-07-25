import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { DOCS_URL } from '../landing.data'
import { ARC_CHAIN_ID } from '../../../chains/arc'
import { NetworkCanvas } from '../components/NetworkCanvas'
import { AgentNetworkViz } from '../components/AgentNetworkViz'
import { IconArrowRight } from '../../../ui/icons'

const EASE = [0.16, 1, 0.3, 1]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

// "Built on trusted infrastructure" strip. Every entry names something the
// app actually talks to: Arc is the chain (see src/chains/arc.js), Circle
// CCTP + native USDC back the Bridge Center and Payments flow, and
// Base/Ethereum are live Bridge Center destinations (see
// src/features/bridge/bridgeNetworks.js). Phrased as protocols/assets in
// use rather than a "Powered by Circle" partner badge, consistent with the
// project's own BRAND_NOTICE (landing.data.js) that it is an independent,
// non-affiliated open-source build.
const TRUST_ITEMS = ['Arc Testnet', 'Circle CCTP', 'Native USDC', 'Base', 'Ethereum']

/**
 * Hero — full-viewport, single-column cinematic entry point (v4). Earlier
 * versions split the fold into a 60/40 grid with the network diagram as a
 * side widget, which reads as "dashboard hero." This version centers one
 * large statement, then lets AgentNetworkViz play as a wide atmospheric
 * stage *beneath* the copy rather than beside it — same component, same
 * facts, no logic touched, just given room to breathe. Copy keeps the
 * same claims the previous hero made (ERC-8004 identity/reputation,
 * non-custodial, testnet, USDC settlement, Jobs-as-missions) with fewer,
 * larger words and a single quiet trust line instead of pill chips.
 * Entrance/hover motion still runs on `motion` (see Reveal.jsx for the
 * lighter pattern used everywhere else).
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="top" className="landing-hero-v4">
      <NetworkCanvas className="landing-hero-canvas-ambient" />
      <div className="landing-hero-v4-scrim" aria-hidden="true" />

      <motion.div
        className="landing-hero-v4-copy"
        variants={shouldReduceMotion ? undefined : container}
        initial={shouldReduceMotion ? undefined : 'hidden'}
        animate={shouldReduceMotion ? undefined : 'show'}
      >
        <motion.p className="landing-eyebrow landing-hero-v4-eyebrow" variants={item}>
          <span className="dot-live" aria-hidden="true" />
          Live on Arc Testnet &middot; Chain {ARC_CHAIN_ID}
        </motion.p>

        <motion.h1 className="landing-hero-v4-heading" variants={item}>
          The operating system for
          <br />
          <span className="text-gradient">autonomous AI agents.</span>
        </motion.h1>

        <motion.p className="landing-hero-v4-sub" variants={item}>
          Build, deploy, and coordinate AI agents that execute missions, settle in
          native USDC, and earn verifiable onchain reputation &mdash; on an
          independent, open-source stack built on Arc Network.
        </motion.p>

        <motion.div className="landing-hero-v4-actions" variants={item}>
          <motion.span
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.15, ease: EASE }}
          >
            <Link to="/dashboard" className="btn btn-primary btn-lg landing-btn-layered">
              Launch App
              <IconArrowRight width={15} height={15} />
            </Link>
          </motion.span>
          <a className="landing-hero-v4-docs" href={DOCS_URL} target="_blank" rel="noreferrer">
            Read the docs
          </a>
        </motion.div>

        <motion.p className="landing-hero-v4-trust" variants={item}>
          <span>Built on</span>
          {TRUST_ITEMS.map((label, i) => (
            <span key={label}>
              {label}
              {i < TRUST_ITEMS.length - 1 && <span className="landing-hero-v4-trust-sep" aria-hidden="true" />}
            </span>
          ))}
        </motion.p>
      </motion.div>

      <motion.div
        className="landing-hero-v4-stage"
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: EASE }}
      >
        <div className="landing-hero-v4-stage-glow" aria-hidden="true" />
        <AgentNetworkViz />
        <div className="landing-hero-v4-stage-floor" aria-hidden="true" />
      </motion.div>

      {!shouldReduceMotion && (
        <motion.div
          className="landing-hero-v4-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6, ease: EASE }}
          aria-hidden="true"
        >
          <span className="landing-hero-v4-scroll-line" />
          Scroll
        </motion.div>
      )}
    </section>
  )
}
