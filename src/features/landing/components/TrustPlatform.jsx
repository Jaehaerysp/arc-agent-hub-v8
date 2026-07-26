import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { IconExternal, IconChevronRight } from '../../../ui/icons'
import { usePreviewCard } from '../../../hooks/usePreviewCard'
import { AnimatedCounter } from '../../../ui/AnimatedCounter'
import { staggerList, staggerItem } from './showcaseMotion'
import {
  BUILT_ON_ARC_FLOW,
  BUILT_ON_ARC_TAGLINE,
  PLATFORM_HIGHLIGHTS,
  RELIABILITY_METRICS,
  RELIABILITY_METRICS_NOTE,
  SECURITY_PRACTICES,
  ECOSYSTEM_HUB,
  ECOSYSTEM_NODES,
  OPEN_SOURCE_LINKS,
  COMMUNITY_LINKS,
  ROADMAP_COMPLETED,
  ROADMAP_PLANNED,
  FAQ_ITEMS,
} from '../landing.data'

/**
 * Phase 2E — Trust & Ecosystem. Presentation layer only: no new on-chain
 * reads/writes, no routing changes, no touched blockchain logic. Every
 * widget here is a static/representative preview in the same spirit as
 * DevPlatform.jsx (Phase 2D) — illustrative metrics are labeled as such,
 * every link is a real repo/docs URL, and nothing here claims an
 * official Arc/Circle partnership (see BUILT_ON_ARC_TAGLINE and
 * BRAND_NOTICE in landing.data.js).
 */

// --- Built on Arc (vertical architecture flow) ---

export function BuiltOnArcFlow() {
  const shouldReduceMotion = useReducedMotion()
  const { ref, entered } = usePreviewCard()

  return (
    <div className="boa-flow" ref={ref}>
      {BUILT_ON_ARC_FLOW.map((node, i) => (
        <div className="boa-row" key={node.key}>
          <motion.div
            className="boa-node"
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
            animate={shouldReduceMotion ? undefined : entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.4, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="boa-node-index mono">{String(i + 1).padStart(2, '0')}</span>
            <div className="boa-node-body">
              <div className="boa-node-title">{node.title}</div>
              <p className="boa-node-desc">{node.desc}</p>
            </div>
          </motion.div>
          {i < BUILT_ON_ARC_FLOW.length - 1 && (
            <span className={`boa-connector${entered ? ' is-entered' : ''}`} aria-hidden="true" />
          )}
        </div>
      ))}
      <p className="boa-tagline">{BUILT_ON_ARC_TAGLINE}</p>
    </div>
  )
}

// --- Platform Highlights ---

const STATUS_TONE = { Live: 'success', Stable: 'accent', Optimized: 'warning' }

export function PlatformHighlightsGrid() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="ph-grid"
      variants={shouldReduceMotion ? undefined : staggerList({ staggerChildren: 0.06 })}
      initial={shouldReduceMotion ? undefined : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'show'}
      viewport={{ once: true, amount: 0.2 }}
    >
      {PLATFORM_HIGHLIGHTS.map((item) => (
        <motion.div className="ph-card" key={item.key} variants={shouldReduceMotion ? undefined : staggerItem}>
          <div className="ph-card-head">
            <span className="ph-card-icon"><item.icon width={16} height={16} /></span>
            <span className={`ph-status ph-status-${(STATUS_TONE[item.status] || 'muted')}`}>{item.status}</span>
          </div>
          <div className="ph-card-title">{item.title}</div>
          <p className="ph-card-desc">{item.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}

// --- Reliability Dashboard ---

export function ReliabilityDashboard() {
  const { ref, entered } = usePreviewCard()

  return (
    <div className="rd-panel" ref={ref}>
      <div className="mock-chrome">
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-url">app.arc-agent-hub.xyz/status</span>
      </div>
      <div className="rd-grid">
        {RELIABILITY_METRICS.map((m) => (
          <div className="rd-tile" key={m.key}>
            <span className="rd-tile-icon"><m.icon width={14} height={14} /></span>
            <div className="rd-tile-value mono">
              {entered ? <AnimatedCounter value={m.value} suffix={m.suffix} decimals={m.decimals} /> : '0'}
            </div>
            <div className="rd-tile-label">{m.label}</div>
          </div>
        ))}
      </div>
      <p className="rd-note">{RELIABILITY_METRICS_NOTE}</p>
    </div>
  )
}

// --- Security ---

export function SecurityGrid() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="sec-grid"
      variants={shouldReduceMotion ? undefined : staggerList({ staggerChildren: 0.06 })}
      initial={shouldReduceMotion ? undefined : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'show'}
      viewport={{ once: true, amount: 0.2 }}
    >
      {SECURITY_PRACTICES.map((item) => (
        <motion.div className="sec-card" key={item.title} variants={shouldReduceMotion ? undefined : staggerItem}>
          <span className="sec-card-icon"><item.icon width={16} height={16} /></span>
          <div className="sec-card-title">{item.title}</div>
          <p className="sec-card-desc">{item.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}

// --- Ecosystem visualization (hub + spokes, animated connection lines) ---

export function EcosystemGraph() {
  const { ref, entered } = usePreviewCard()
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className={`eco-graph${entered ? ' is-entered' : ''}`} ref={ref}>
      <div className="eco-hub">
        <div className="eco-hub-title">{ECOSYSTEM_HUB.title}</div>
        <p className="eco-hub-desc">{ECOSYSTEM_HUB.desc}</p>
      </div>
      <div className="eco-spokes">
        {ECOSYSTEM_NODES.map((node, i) => (
          <motion.div
            className="eco-spoke"
            key={node.key}
            initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
            animate={shouldReduceMotion ? undefined : entered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eco-spoke-line" aria-hidden="true" />
            <span className="eco-spoke-icon"><node.icon width={15} height={15} /></span>
            <div className="eco-spoke-title">{node.title}</div>
            <p className="eco-spoke-desc">{node.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// --- Open Source ---

export function OpenSourcePanel() {
  return (
    <div className="oss-grid">
      {OPEN_SOURCE_LINKS.map((link) => (
        <a className="oss-card" key={link.key} href={link.href} target="_blank" rel="noreferrer">
          <span className="oss-card-icon"><link.icon width={16} height={16} /></span>
          <div className="oss-card-body">
            <div className="oss-card-title">{link.title}</div>
            <p className="oss-card-desc">{link.desc}</p>
          </div>
          <IconExternal width={13} height={13} className="oss-card-external" />
        </a>
      ))}
    </div>
  )
}

// --- Community ---

export function CommunityGrid() {
  return (
    <div className="community-grid">
      {COMMUNITY_LINKS.map((link) => (
        <a
          className="community-card"
          key={link.key}
          href={link.href}
          target={link.external ? '_blank' : undefined}
          rel={link.external ? 'noreferrer' : undefined}
        >
          <span className="community-card-icon"><link.icon width={16} height={16} /></span>
          <span className="community-card-title">{link.title}</span>
          <IconExternal width={12} height={12} className="community-card-external" />
        </a>
      ))}
    </div>
  )
}

// --- Roadmap ---

export function RoadmapTimeline() {
  return (
    <div className="rm-columns">
      <div className="rm-column">
        <div className="rm-column-head"><span className="rm-dot rm-dot-done" />Completed</div>
        <ul className="rm-list">
          {ROADMAP_COMPLETED.map((item) => (
            <li className="rm-item" key={item.title}>
              <div className="rm-item-title">{item.title}</div>
              <p className="rm-item-desc">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="rm-column">
        <div className="rm-column-head"><span className="rm-dot rm-dot-planned" />Planned</div>
        <ul className="rm-list">
          {ROADMAP_PLANNED.map((item) => (
            <li className="rm-item rm-item-planned" key={item.title}>
              <div className="rm-item-title">{item.title}</div>
              <p className="rm-item-desc">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// --- FAQ ---

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="faq-list">
      {FAQ_ITEMS.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.q}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
            >
              <span>{item.q}</span>
              <IconChevronRight width={15} height={15} className="faq-chevron" />
            </button>
            <div className="faq-answer" role="region">
              <p>{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
