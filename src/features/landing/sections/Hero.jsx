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
 * Hero — v5 "operating system" redesign. Presentation-only change from v4:
 * same copy claims, same Reveal-style stagger, same NetworkCanvas ambient
 * layer and untouched AgentNetworkViz (no logic, routes, or data touched
 * anywhere in this file). What changes is composition — v4 stacked the
 * diagram full-width beneath centered copy; v5 is a true full-viewport
 * two-column split (editorial left column of massive type, a live "OS
 * window" on the right) so the network diagram reads as a running product
 * surface next to the statement, not decoration underneath it. The stage
 * is wrapped in a window-chrome frame but the inner `.landing-hero-v4-stage`
 * subtree (glow, floor, AgentNetworkViz) is reused byte-for-byte so the
 * packet-loop animation and floating status cards keep their existing
 * positioning math.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="top" className="landing-hero-v4 relative w-full bg-bg-base">
      <NetworkCanvas className="landing-hero-canvas-ambient" />
      <div className="landing-hero-v4-scrim" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-y-16 gap-x-10 px-6 pb-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-x-16 lg:px-16">
        {/* ---- Left: massive editorial statement ---- */}
        <motion.div
          className="relative"
          variants={shouldReduceMotion ? undefined : container}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'show'}
        >
          <motion.p
            className="landing-eyebrow mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent-neon"
            variants={item}
          >
            <span className="dot-live" aria-hidden="true" />
            Live on Arc Testnet &middot; Chain {ARC_CHAIN_ID}
          </motion.p>

          <motion.h1
            className="font-display text-[clamp(44px,7.4vw,108px)] font-medium leading-[0.98] tracking-[-0.03em] text-text-primary"
            variants={item}
          >
            The operating
            <br />
            system for
            <br />
            <span className="text-gradient">autonomous agents.</span>
          </motion.h1>

          <motion.p
            className="mt-8 max-w-[560px] text-[clamp(16px,1.6vw,20px)] leading-[1.65] text-text-secondary"
            variants={item}
          >
            Build, deploy, and coordinate AI agents that execute missions, settle in
            native USDC, and earn verifiable onchain reputation &mdash; on an
            independent, open-source stack built on Arc Network.
          </motion.p>

          <motion.div className="mt-10 flex flex-wrap items-center gap-5" variants={item}>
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
            <a
              className="text-sm font-medium text-text-secondary underline-offset-4 transition-colors hover:text-text-primary hover:underline"
              href={DOCS_URL}
              target="_blank"
              rel="noreferrer"
            >
              Read the docs
            </a>
          </motion.div>

          <motion.p
            className="mt-14 flex flex-wrap items-center gap-x-1 gap-y-2 font-mono text-xs text-text-muted"
            variants={item}
          >
            <span className="mr-2 uppercase tracking-[0.1em]">Built on</span>
            {TRUST_ITEMS.map((label, i) => (
              <span key={label} className="flex items-center text-text-secondary">
                {label}
                {i < TRUST_ITEMS.length - 1 && <span className="mx-3 h-3 w-px bg-border-strong" aria-hidden="true" />}
              </span>
            ))}
          </motion.p>
        </motion.div>

        {/* ---- Right: live "OS window" stage ---- */}
        <motion.div
          className="relative"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
        >
          <div className="relative rounded-2xl border border-border bg-bg-card/50 shadow-glow backdrop-blur-xl">
            <div className="flex items-center gap-2 rounded-t-2xl border-b border-border/70 bg-bg-elevated/60 px-5 py-3.5">
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
              </span>
              <span className="ml-2.5 font-mono text-xs tracking-wide text-text-muted">Arc OS &middot; Live Network</span>
              <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success" style={{ animation: shouldReduceMotion ? undefined : 'pulse 2s ease-in-out infinite' }} />
                Live
              </span>
            </div>
            <div className="landing-hero-v4-stage !mx-0 !mt-0 !max-w-none !px-6 !py-10 sm:!px-10">
              <div className="landing-hero-v4-stage-glow" aria-hidden="true" />
              <AgentNetworkViz />
              <div className="landing-hero-v4-stage-floor" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </div>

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
