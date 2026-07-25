import { useReducedMotion } from 'motion/react'
import {
  IconAgent,
  IconWallet,
  IconBriefcase,
  IconTransfer,
  IconBridge,
  IconUser,
  IconStar,
  IconActivity,
} from '../../../ui/icons'

// Eight satellite modules arranged in a circle around the Arc Agent Hub
// center node. Angles start at -90deg (top) and step 45deg clockwise, so
// the layout is a plain octagon — no per-node coordinate hand-tuning to
// keep in sync if a module is ever renamed.
const CENTER = { x: 220, y: 240 }
const RADIUS = 170
const NODES = [
  { key: 'agent', label: 'AI Agent', icon: IconAgent, angle: -90 },
  { key: 'wallet', label: 'Wallet', icon: IconWallet, angle: -45 },
  { key: 'mission', label: 'Mission', icon: IconBriefcase, angle: 0 },
  { key: 'usdc', label: 'USDC Settlement', icon: IconTransfer, angle: 45 },
  { key: 'bridge', label: 'Bridge', icon: IconBridge, angle: 90 },
  { key: 'identity', label: 'Identity', icon: IconUser, angle: 135 },
  { key: 'reputation', label: 'Reputation', icon: IconStar, angle: 180 },
  { key: 'analytics', label: 'Analytics', icon: IconActivity, angle: 225 },
].map((node) => {
  const rad = (node.angle * Math.PI) / 180
  return {
    ...node,
    x: Math.round(CENTER.x + RADIUS * Math.cos(rad)),
    y: Math.round(CENTER.y + RADIUS * Math.sin(rad)),
  }
})

// Floating glass status cards overlaid on the diagram. Rather than four
// independent flourishes, these read left-to-right, top-to-bottom as one
// causal sequence — the same lifecycle a real job goes through end to end
// (see docs/DESIGN_VISION.md's Jobs section): a mission is opened, the
// agent's wallet signs off on it, USDC settles, and reputation moves as a
// direct result. Delays are spaced across the loop below so a card lights
// up as the packet animation reaches its node, not on an arbitrary timer.
const STORY_DURATION = 8.8 // seconds — must match the packet path below
const STATUS_CARDS = [
  { key: 'mission', title: 'Mission created', detail: 'Job #2214 · opened', pos: 'top-left', delay: '0s' },
  { key: 'wallet', title: 'Wallet signed', detail: 'Approved in 1 tap', pos: 'top-right', delay: '2.2s' },
  { key: 'usdc', title: 'USDC settled', detail: '+128.40 USDC', pos: 'bottom-left', delay: '4.4s' },
  { key: 'reputation', title: 'Reputation', detail: null, pos: 'bottom-right', delay: '6.6s' },
]

// The four stops the packet visits, in story order — Mission created, then
// the agent's Wallet signs, then USDC Settlement, then Reputation updates.
// Built from NODES rather than hand-typed coordinates, so if a module ever
// moves on the octagon, the path updates with it automatically.
const NODE_BY_KEY = Object.fromEntries(NODES.map((n) => [n.key, n]))
const STORY_KEYS = ['mission', 'wallet', 'usdc', 'reputation']
const PACKET_PATH = STORY_KEYS
  .flatMap((key) => [`L${NODE_BY_KEY[key].x},${NODE_BY_KEY[key].y}`, `L${CENTER.x},${CENTER.y}`])
  .join(' ')

/**
 * AgentNetworkViz — the Hero's right-pane centerpiece: Arc Agent Hub at the
 * center of its own module graph (agent, wallet, mission, USDC settlement,
 * bridge, identity, reputation, analytics). A single packet loops center →
 * Mission → center → Wallet → center → USDC Settlement → center →
 * Reputation → center, in that order, so the motion itself narrates a job's
 * lifecycle rather than just pulsing decoratively. The floating status
 * cards (below) are timed to light up as the packet reaches each stop.
 * Pure SVG + CSS (see the `.landing-network-*` rules in
 * styles/landing.css) — no canvas, no new dependency, and every animation
 * is disabled under prefers-reduced-motion via CSS alone so it degrades
 * safely even outside React's render path.
 */
export function AgentNetworkViz() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="landing-network" aria-hidden="true">
      <svg
        className="landing-network-svg"
        viewBox="0 0 440 480"
        role="img"
        aria-label="Arc Agent Hub connected to Agent, Wallet, Mission, USDC Settlement, Bridge, Identity, Reputation, and Analytics modules"
      >
        <defs>
          <radialGradient id="network-center-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-neon)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent-neon)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="network-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-neon)" />
          </linearGradient>
        </defs>

        <circle cx={CENTER.x} cy={CENTER.y} r={92} fill="url(#network-center-glow)" />

        {NODES.map((node) => (
          <line
            key={`line-${node.key}`}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={node.x}
            y2={node.y}
            className="landing-network-line"
            stroke="url(#network-line)"
          />
        ))}

        {!shouldReduceMotion && (
          <circle r="3.5" className="landing-network-packet" fill="var(--accent-neon)">
            <animateMotion
              dur={`${STORY_DURATION}s`}
              repeatCount="indefinite"
              path={`M${CENTER.x},${CENTER.y} ${PACKET_PATH}`}
            />
          </circle>
        )}

        <g className="landing-network-center">
          <circle cx={CENTER.x} cy={CENTER.y} r={44} className="landing-network-center-ring" />
          <text x={CENTER.x} y={CENTER.y - 5} textAnchor="middle" className="landing-network-center-label">
            Arc Agent
          </text>
          <text x={CENTER.x} y={CENTER.y + 13} textAnchor="middle" className="landing-network-center-label">
            Hub
          </text>
        </g>

        {NODES.map((node) => {
          const Icon = node.icon
          return (
            <g key={node.key} className={`landing-network-node landing-network-node-${node.key}`}>
              <circle cx={node.x} cy={node.y} r={26} className="landing-network-node-ring" />
              <Icon
                x={node.x - 10}
                y={node.y - 10}
                width={20}
                height={20}
                className="landing-network-node-icon"
              />
              <text x={node.x} y={node.y + 40} textAnchor="middle" className="landing-network-node-label">
                {node.label}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="landing-network-cards">
        {STATUS_CARDS.map((card) => (
          <div
            key={card.key}
            className={`landing-network-card landing-network-card-${card.pos}`}
            style={{ '--card-delay': card.delay }}
          >
            <span className="landing-network-card-dot" />
            <div>
              <p className="landing-network-card-title">{card.title}</p>
              {card.key === 'reputation' ? (
                <p className="landing-network-card-detail landing-network-card-reputation">
                  <span className="landing-network-rep-track">
                    <span className="landing-network-rep-from">84</span>
                    <span className="landing-network-rep-to">85</span>
                  </span>
                  <span className="landing-network-rep-caret">&uarr;</span>
                </p>
              ) : (
                <p className="landing-network-card-detail">{card.detail}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
