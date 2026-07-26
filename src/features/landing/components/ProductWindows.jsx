import { AnimatedCounter } from '../../../ui/AnimatedCounter'
import {
  IconAgent,
  IconBridge,
  IconSwap,
  IconTransfer,
  IconStar,
  IconShield,
  IconLayers,
  IconCheck,
  IconArrowUpRight,
  IconZap,
  IconWallet,
  IconBriefcase,
  IconClock,
} from '../../../ui/icons'
import { OSWindow, WindowStat, WindowRow, WindowBadge, WindowTimeline } from './OSWindow'

/**
 * ProductWindows — Phase 2B. One illustrative "real product window" per app
 * surface (Mission Control, Wallet, Bridge, Swap, Treasury, Reputation,
 * Analytics, Marketplace), expanded from single-purpose cards into fuller
 * module previews (timelines, badges, catalogs, route visualization) while
 * keeping the same building blocks ShowcaseMockups.jsx already established:
 * real React + Tailwind markup, no screenshots, every number static and
 * representative rather than a live balance or contract read. Export names
 * are unchanged from Phase 2A so ProductShowcase.jsx's imports and row
 * order/copy are untouched, per the "don't redesign Product Showcase"
 * constraint — only what's rendered *inside* each window changed.
 */

export function DashboardWindow() {
  return (
    <OSWindow
      title="app.arc-agent-hub.xyz/dashboard"
      breadcrumbs={['Arc OS', 'Mission Control']}
      notifications={3}
    >
      <div className="grid grid-cols-3 gap-3">
        <WindowStat label="Active Missions" value={<AnimatedCounter value={12} />} delta="+2 today" tone="up" />
        <WindowStat label="Queue" value={<AnimatedCounter value={4} />} delta="Next in 3m" />
        <WindowStat label="Agents Online" value={<AnimatedCounter value={24} />} delta="of 26 total" tone="up" />
      </div>

      <div className="mt-5">
        <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Mission #2214 — execution</p>
        <WindowTimeline steps={['Created', 'Assigned', 'Executing', 'Settled']} activeIndex={2} />
      </div>

      <div className="mt-5 space-y-1">
        <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Agent assignments</p>
        <WindowRow icon={IconAgent} title="Yield Farmer" subtitle="Mission #2214 · executing" value={<WindowBadge tone="accent">Live</WindowBadge>} />
        <WindowRow icon={IconBridge} title="Bridge Runner" subtitle="Mission #2211 · settled" value="+12.45" valueSub="USDC" valueTone="up" />
        <WindowRow icon={IconSwap} title="Arb Bot" subtitle="Queued · starts in 3m" value={<WindowBadge>Queued</WindowBadge>} />
      </div>
    </OSWindow>
  )
}

export function WalletWindow() {
  return (
    <OSWindow
      title="app.arc-agent-hub.xyz/wallet"
      breadcrumbs={['Arc OS', 'Wallet']}
      notifications={1}
    >
      <div className="rounded-xl border border-border/70 bg-bg-elevated/50 p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Total balance · non-custodial</p>
          <WindowBadge tone="success">Native USDC</WindowBadge>
        </div>
        <p className="mt-1.5 font-display text-2xl text-text-primary">
          <AnimatedCounter value={12430.75} decimals={2} prefix="$" />
        </p>
        <p className="mt-0.5 text-xs font-medium text-success">+0.9% today</p>
      </div>

      <div className="mt-4 space-y-1">
        <WindowRow icon={IconWallet} title="Main Wallet" subtitle="8,430.50 USDC" value="Default" />
        <WindowRow icon={IconWallet} title="Trading Wallet" subtitle="4,000.25 USDC" value="Active" />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <WindowBadge tone="accent">Arc Testnet</WindowBadge>
        <WindowBadge>Base</WindowBadge>
        <WindowBadge>Ethereum</WindowBadge>
      </div>

      <div className="mt-4 space-y-1">
        <p className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Recent transactions</p>
        <WindowRow icon={IconTransfer} title="Mission settlement" subtitle="2m ago" value="+12.45" valueSub="USDC" valueTone="up" />
        <WindowRow icon={IconBridge} title="Bridge to Base" subtitle="15m ago" value="-500" valueSub="USDC" />
      </div>
    </OSWindow>
  )
}

export function BridgeWindow() {
  return (
    <OSWindow
      title="app.arc-agent-hub.xyz/bridge"
      breadcrumbs={['Arc OS', 'Bridge']}
      network="Base Testnet"
    >
      <div className="flex items-center gap-3">
        <div className="flex-1 rounded-xl border border-border/70 bg-bg-elevated/50 p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">From</p>
          <p className="mt-1 text-sm font-medium text-text-primary">Arc Testnet</p>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-dim)] text-accent-neon">
          <IconArrowUpRight width={14} height={14} className="rotate-90" />
        </span>
        <div className="flex-1 rounded-xl border border-border/70 bg-bg-elevated/50 p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">To</p>
          <p className="mt-1 text-sm font-medium text-text-primary">Base Testnet</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-border/70 bg-bg-elevated/50 p-4">
        <div className="flex items-baseline justify-between">
          <span className="font-display text-2xl text-text-primary">100.00</span>
          <span className="font-mono text-xs text-text-muted">USDC via Circle CCTP</span>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Settlement status</p>
          <WindowBadge tone="accent">Attesting</WindowBadge>
        </div>
        <WindowTimeline steps={['Initiated', 'Attesting', 'Minting', 'Complete']} activeIndex={1} />
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-text-muted">
        <span className="flex items-center gap-1"><IconClock width={12} height={12} /> Est. completion &middot; ~18 sec</span>
        <span>Fee &middot; 0.00 USDC</span>
      </div>
      <div className="btn btn-primary mt-4 w-full justify-center">Bridge Now</div>
    </OSWindow>
  )
}

export function SwapWindow() {
  return (
    <OSWindow
      title="app.arc-agent-hub.xyz/swap"
      breadcrumbs={['Arc OS', 'Swap']}
    >
      <div className="rounded-xl border border-border/70 bg-bg-elevated/50 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">You pay</p>
        <div className="mt-1.5 flex items-baseline justify-between">
          <span className="font-display text-2xl text-text-primary">100</span>
          <span className="text-sm font-medium text-text-secondary">USDC</span>
        </div>
      </div>
      <div className="relative my-1.5 flex justify-center">
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-bg-card text-accent-neon">
          <IconSwap width={13} height={13} />
        </span>
      </div>
      <div className="rounded-xl border border-border/70 bg-bg-elevated/50 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">You receive</p>
        <div className="mt-1.5 flex items-baseline justify-between">
          <span className="font-display text-2xl text-text-primary">99.87</span>
          <span className="text-sm font-medium text-text-secondary">ANV</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-lg border border-border/50 bg-bg-elevated/30 px-3 py-2 font-mono text-[11px] text-text-muted">
        <span className="rounded-full bg-[var(--accent-dim)] px-2 py-0.5 text-accent-neon">USDC</span>
        <span className="h-px flex-1 bg-border-strong" />
        <span className="rounded-full bg-bg-elevated px-2 py-0.5">Arc Pool</span>
        <span className="h-px flex-1 bg-border-strong" />
        <span className="rounded-full bg-[var(--accent-dim)] px-2 py-0.5 text-accent-neon">ANV</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <WindowStat label="Price impact" value="0.02%" tone="up" />
        <WindowStat label="Slippage" value="0.3%" />
      </div>
      <div className="btn btn-primary mt-3 w-full justify-center">Swap Now</div>
    </OSWindow>
  )
}

export function TreasuryWindow() {
  const allocations = [
    { label: 'Operating', pct: 46, color: 'bg-accent' },
    { label: 'Reserve', pct: 34, color: 'bg-accent-neon' },
    { label: 'Yield-bearing', pct: 20, color: 'bg-success' },
  ]
  const monthly = [30, 44, 38, 52, 60, 49, 68, 74]
  return (
    <OSWindow
      title="app.arc-agent-hub.xyz/treasury"
      breadcrumbs={['Arc OS', 'Treasury']}
    >
      <div className="grid grid-cols-3 gap-3">
        <WindowStat label="Treasury AUM" value={<AnimatedCounter value={24300000} prefix="$" />} delta="+4.6%" tone="up" />
        <WindowStat label="Revenue (mo)" value={<AnimatedCounter value={186400} prefix="$" />} delta="+9.1%" tone="up" />
        <WindowStat label="Payments" value={<AnimatedCounter value={1284} />} delta="this month" />
      </div>

      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-bg-elevated/70">
        <div className="flex h-full w-full">
          {allocations.map((a) => (
            <div key={a.label} className={a.color} style={{ width: `${a.pct}%` }} />
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        {allocations.map((a) => (
          <span key={a.label} className="flex items-center gap-2 text-xs text-text-secondary">
            <span className={`h-2 w-2 rounded-full ${a.color}`} /> {a.label} <span className="text-text-primary">{a.pct}%</span>
          </span>
        ))}
      </div>

      <div className="mt-5">
        <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Monthly activity</p>
        <div className="flex h-16 items-end gap-2">
          {monthly.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-accent to-accent-neon" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </OSWindow>
  )
}

export function ReputationWindow() {
  return (
    <OSWindow
      title="app.arc-agent-hub.xyz/reputation"
      breadcrumbs={['Arc OS', 'Reputation']}
    >
      <div className="flex items-center gap-5">
        <div
          className="grid h-24 w-24 shrink-0 place-items-center rounded-full"
          style={{ background: 'conic-gradient(var(--accent-neon) 92%, var(--border) 0)' }}
        >
          <div className="grid h-[76px] w-[76px] place-items-center rounded-full bg-bg-card">
            <span className="font-display text-2xl text-text-primary"><AnimatedCounter value={92} /></span>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-text-primary">Trust Score</p>
          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-success">
            <IconArrowUpRight width={12} height={12} /> +4 this week
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <WindowBadge tone="accent"><IconShield width={11} height={11} /> Validated</WindowBadge>
            <WindowBadge><IconStar width={11} height={11} /> 128 reviews</WindowBadge>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <WindowStat label="Completed missions" value={<AnimatedCounter value={214} />} delta="+6 this week" tone="up" />
        <WindowStat label="Agent ranking" value="Top 8%" delta="of validators" tone="up" />
      </div>

      <div className="mt-4 space-y-1">
        <p className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Validation history</p>
        <WindowRow icon={IconCheck} title="data-labeling-042" subtitle="2h ago" value={<WindowBadge tone="success">Passed</WindowBadge>} />
        <WindowRow icon={IconCheck} title="bridge-settlement-118" subtitle="1d ago" value={<WindowBadge tone="success">Passed</WindowBadge>} />
        <WindowRow icon={IconStar} title="Reputation updated" subtitle="1d ago" value="+4" valueTone="up" />
      </div>
    </OSWindow>
  )
}

export function AnalyticsWindow() {
  const bars = [40, 62, 48, 70, 58, 82, 66]
  return (
    <OSWindow
      title="app.arc-agent-hub.xyz/analytics"
      breadcrumbs={['Arc OS', 'Analytics']}
    >
      <div className="grid grid-cols-2 gap-3">
        <WindowStat label="Throughput" value={<AnimatedCounter value={1840} suffix="/day" />} delta="+12.6%" tone="up" />
        <WindowStat label="Success rate" value={<AnimatedCounter value={99.2} decimals={1} suffix="%" />} delta="+0.3%" tone="up" />
      </div>
      <div className="mt-5 flex h-24 items-end gap-2.5">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-accent to-accent-neon" style={{ height: `${h}%` }} />
        ))}
      </div>
      <p className="mt-2 text-center font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Last 7 days</p>

      <div className="mt-4 space-y-1">
        <p className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Activity timeline</p>
        <WindowRow icon={IconZap} title="Volume settled" subtitle="Today" value={<AnimatedCounter value={24300000} prefix="$" />} valueTone="up" />
        <WindowRow icon={IconBriefcase} title="Transactions" subtitle="Today" value={<AnimatedCounter value={152700} suffix="+" />} valueTone="up" />
      </div>
    </OSWindow>
  )
}

export function MarketplaceWindow() {
  const categories = ['All', 'DeFi', 'Trading', 'Automation']
  const agents = [
    { name: 'Yield Farmer', tag: 'DeFi', score: 92, price: '4.5 USDC/mo' },
    { name: 'NFT Sniper', tag: 'Trading', score: 88, price: '3.2 USDC/mo' },
    { name: 'DCA Buyer', tag: 'Automation', score: 95, price: '2.8 USDC/mo' },
  ]
  return (
    <OSWindow
      title="app.arc-agent-hub.xyz/marketplace"
      breadcrumbs={['Arc OS', 'Marketplace']}
      notifications={2}
    >
      <div className="mb-3 flex items-center gap-2 rounded-lg border border-border/70 bg-bg-elevated/50 px-3 py-2 text-sm text-text-muted">
        <IconLayers width={14} height={14} /> Search agents&hellip;
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {categories.map((c, i) => (
          <span
            key={c}
            className={
              i === 0
                ? 'rounded-full bg-[var(--accent-dim)] px-3 py-1 text-xs font-medium text-accent-neon'
                : 'rounded-full border border-border/70 px-3 py-1 text-xs text-text-muted'
            }
          >
            {c}
          </span>
        ))}
      </div>

      <div className="space-y-1">
        {agents.map((a) => (
          <div key={a.name} className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-bg-elevated/40">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-dim)] text-accent-neon">
              <IconAgent width={16} height={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary">{a.name}</p>
              <p className="flex items-center gap-1 truncate text-xs text-text-muted">
                {a.tag} &middot; <IconStar width={10} height={10} className="text-accent-neon" /> {a.score}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-border/70 bg-bg-elevated/60 px-2.5 py-1 font-mono text-[11px] text-text-secondary">
              {a.price}
            </span>
            <span className="btn btn-primary shrink-0 !px-3 !py-1 text-xs">Deploy</span>
          </div>
        ))}
      </div>
    </OSWindow>
  )
}
