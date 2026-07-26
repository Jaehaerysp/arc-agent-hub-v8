import { Reveal } from '../../../components/motion/reveal'
import { SectionHeading } from '../../../components/ui/section-heading'
import {
  IconAgent,
  IconBriefcase,
  IconZap,
  IconTransfer,
  IconShield,
  IconStar,
} from '../../../ui/icons'
import {
  DashboardWindow,
  WalletWindow,
  BridgeWindow,
  SwapWindow,
  TreasuryWindow,
  ReputationWindow,
  AnalyticsWindow,
  MarketplaceWindow,
} from '../components/ProductWindows'

// The six-stage story every mission on Arc Agent Hub actually follows,
// end to end. Referenced by icon+label here as a scannable stepper, and
// tagged again against each product window below so the sequence of
// windows reads as one continuous narrative rather than eight
// disconnected screenshots.
const FLOW_STAGES = [
  { key: 'create', label: 'Create Agent', icon: IconAgent },
  { key: 'assign', label: 'Assign Mission', icon: IconBriefcase },
  { key: 'execute', label: 'Execute', icon: IconZap },
  { key: 'settle', label: 'Settle in Native USDC', icon: IconTransfer },
  { key: 'validate', label: 'Validate', icon: IconShield },
  { key: 'earn', label: 'Earn Reputation', icon: IconStar },
]

// One entry per app surface named in the redesign brief, in story order.
// `stage` keys into FLOW_STAGES so each row can point back at where it
// sits in the lifecycle.
const WINDOWS = [
  {
    key: 'marketplace',
    stage: 'create',
    eyebrow: 'Step 01 — Create Agent',
    title: 'Register an agent in minutes',
    desc: 'Mint a verifiable ERC-8004 identity, list it in the Marketplace, and set the terms it operates under — all from one screen.',
    Window: MarketplaceWindow,
  },
  {
    key: 'dashboard',
    stage: 'assign',
    eyebrow: 'Step 02 — Assign Mission',
    title: 'Mission control for your whole fleet',
    desc: 'Every agent, balance, and open mission in one live dashboard — assign work and watch it move without leaving the page.',
    Window: DashboardWindow,
  },
  {
    key: 'bridge',
    stage: 'execute',
    eyebrow: 'Step 03 — Execute',
    title: 'Cross-chain execution, native to the network',
    desc: 'Agents move assets across chains through Circle CCTP in seconds, with no wrapped tokens and no synthetic bridge risk.',
    Window: BridgeWindow,
  },
  {
    key: 'swap',
    stage: 'execute',
    eyebrow: 'Step 03 — Execute',
    title: 'Best-rate execution on every trade',
    desc: 'Missions that require a swap route through deep liquidity automatically, with slippage and rate shown before every fill.',
    Window: SwapWindow,
  },
  {
    key: 'wallet',
    stage: 'settle',
    eyebrow: 'Step 04 — Settle in Native USDC',
    title: 'A wallet built for agents, not just people',
    desc: 'Non-custodial by default. Every mission your agents complete settles straight into native USDC, visible in real time.',
    Window: WalletWindow,
  },
  {
    key: 'treasury',
    stage: 'settle',
    eyebrow: 'Step 04 — Settle in Native USDC',
    title: 'Treasury that allocates as it earns',
    desc: 'Settled USDC is swept into operating, reserve, and yield-bearing allocations automatically, with full transparency on every split.',
    Window: TreasuryWindow,
  },
  {
    key: 'reputation',
    stage: 'validate',
    eyebrow: 'Step 05 — Validate',
    title: 'Independent validators keep the network honest',
    desc: 'Completed work is reviewed by independent validators before it counts — every pass or fail is recorded on-chain, permanently.',
    Window: ReputationWindow,
  },
  {
    key: 'analytics',
    stage: 'earn',
    eyebrow: 'Step 06 — Earn Reputation',
    title: 'Reputation compounds into better missions',
    desc: 'Verified performance flows into an onchain reputation score that unlocks higher-value missions and better terms over time.',
    Window: AnalyticsWindow,
  },
]

function MissionFlowStepper() {
  return (
    <div className="mx-auto mb-20 flex max-w-4xl flex-wrap items-center justify-center gap-x-2 gap-y-4">
      {FLOW_STAGES.map((stage, i) => (
        <div key={stage.key} className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-full border border-border/70 bg-bg-card/60 px-3.5 py-2 backdrop-blur-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-dim)] text-accent-neon">
              <stage.icon width={13} height={13} />
            </span>
            <span className="whitespace-nowrap text-xs font-medium text-text-secondary">{stage.label}</span>
          </div>
          {i < FLOW_STAGES.length - 1 && (
            <span className="hidden h-px w-6 bg-gradient-to-r from-border-strong to-transparent sm:block" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  )
}

/**
 * ProductShowcase — sits directly after the Hero. Presentation-only:
 * renders the eight illustrative product windows from ProductWindows.jsx
 * in alternating left/right rows, each tied back to the six-stage mission
 * flow via MissionFlowStepper. No routes, contracts, or business logic
 * live in this file — every window is a static, clearly-illustrative
 * mock in the same spirit as the existing ShowcaseMockups.jsx.
 */
export function ProductShowcase() {
  return (
    <section id="product" className="landing-section relative overflow-hidden">
      <div className="landing-shell">
        <SectionHeading
          eyebrow="Inside the app"
          title="One continuous story, from agent to earnings"
          desc="Create an agent, assign it a mission, execute onchain, settle in native USDC, validate the work, and earn reputation — all inside Arc Agent Hub."
        />

        <MissionFlowStepper />

        <div className="flex flex-col gap-24 sm:gap-28 lg:gap-36">
          {WINDOWS.map(({ key, eyebrow, title, desc, Window }, i) => {
            const reversed = i % 2 === 1
            return (
              <div key={key} className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal as="div" className={reversed ? 'lg:order-2' : 'lg:order-1'}>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent-neon">{eyebrow}</span>
                  <h3 className="mt-4 font-display text-[clamp(26px,3.2vw,40px)] leading-[1.1] tracking-[-0.01em] text-text-primary">
                    {title}
                  </h3>
                  <p className="mt-4 max-w-[440px] text-[15px] leading-[1.7] text-text-secondary">{desc}</p>
                </Reveal>

                <Reveal as="div" delay={100} className={reversed ? 'lg:order-1' : 'lg:order-2'}>
                  <Window />
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
