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
} from '../../../ui/icons'
import { OSWindow, WindowStat, WindowRow } from './OSWindow'

/**
 * ProductWindows — one illustrative "real product window" per app surface
 * named in the redesign brief (Dashboard, Wallet, Bridge, Swap, Treasury,
 * Reputation, Analytics, Marketplace). Built the same way ShowcaseMockups.jsx
 * already does elsewhere on this page: real React + Tailwind markup, no
 * screenshots, no canvas — and every number here is representative/static,
 * not wired to a live balance or contract read. Reuses the app's own
 * vocabulary (USDC, ANV, ERC-8004, Arc Testnet) so the mock doesn't invent a
 * different product. Rendered by ProductShowcase.jsx immediately after the
 * Hero.
 */

export function DashboardWindow() {
  return (
    <OSWindow title="app.arc-agent-hub.xyz/dashboard">
      <div className="grid grid-cols-3 gap-3">
        <WindowStat label="Active Agents" value={<AnimatedCounter value={24} />} delta="+3 this week" tone="up" />
        <WindowStat label="Reputation" value={<AnimatedCounter value={4680} />} delta="+230" tone="up" />
        <WindowStat label="Total Balance" value={<AnimatedCounter value={12430.75} decimals={2} prefix="$" />} delta="+1.2%" tone="up" />
      </div>
      <div className="mt-5 space-y-1">
        <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Recent activity</p>
        <WindowRow icon={IconAgent} title="Yield Farmer" subtitle="Mission settled · 2m ago" value="+12.45" valueSub="USDC" valueTone="up" />
        <WindowRow icon={IconBridge} title="Bridge to Base" subtitle="15m ago" value="-500" valueSub="USDC" />
        <WindowRow icon={IconSwap} title="Swap USDC → ETH" subtitle="46m ago" value="+2.11" valueSub="USDC" valueTone="up" />
      </div>
    </OSWindow>
  )
}

export function WalletWindow() {
  return (
    <OSWindow title="app.arc-agent-hub.xyz/wallet">
      <div className="rounded-xl border border-border/70 bg-bg-elevated/50 p-4">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Total balance · non-custodial</p>
        <p className="mt-1.5 font-display text-2xl text-text-primary">
          <AnimatedCounter value={12430.75} decimals={2} prefix="$" />
        </p>
        <p className="mt-0.5 text-xs font-medium text-success">+0.9% today</p>
      </div>
      <div className="mt-4 space-y-1">
        <WindowRow icon={IconTransfer} title="USDC" subtitle="Native · Arc Testnet" value="8,742.50" valueSub="+0.01%" valueTone="up" />
        <WindowRow icon={IconLayers} title="ETH" subtitle="Ethereum" value="2.4567" valueSub="+1.25%" valueTone="up" />
        <WindowRow icon={IconZap} title="ARC" subtitle="Arc Native" value="567.64" valueSub="+3.21%" valueTone="up" />
      </div>
    </OSWindow>
  )
}

export function BridgeWindow() {
  return (
    <OSWindow title="app.arc-agent-hub.xyz/bridge">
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
      <div className="mt-4 flex items-center justify-between text-xs text-text-muted">
        <span>Bridge time &middot; ~30 sec</span>
        <span>Network fee &middot; 0.00 USDC</span>
      </div>
      <div className="btn btn-primary mt-4 w-full justify-center">Bridge Now</div>
    </OSWindow>
  )
}

export function SwapWindow() {
  return (
    <OSWindow title="app.arc-agent-hub.xyz/swap">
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
      <p className="mt-3 text-center font-mono text-xs text-text-muted">1 USDC &asymp; 0.9987 ANV &middot; 0.3% slippage</p>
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
  return (
    <OSWindow title="app.arc-agent-hub.xyz/treasury">
      <WindowStat label="Treasury AUM" value={<AnimatedCounter value={24300000} prefix="$" />} delta="+4.6% this month" tone="up" />
      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-bg-elevated/70">
        <div className="flex h-full w-full">
          {allocations.map((a) => (
            <div key={a.label} className={a.color} style={{ width: `${a.pct}%` }} />
          ))}
        </div>
      </div>
      <div className="mt-4 space-y-1">
        {allocations.map((a) => (
          <div key={a.label} className="flex items-center justify-between py-1 text-sm">
            <span className="flex items-center gap-2 text-text-secondary">
              <span className={`h-2 w-2 rounded-full ${a.color}`} /> {a.label}
            </span>
            <span className="font-medium text-text-primary">{a.pct}%</span>
          </div>
        ))}
      </div>
    </OSWindow>
  )
}

export function ReputationWindow() {
  return (
    <OSWindow title="app.arc-agent-hub.xyz/reputation">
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
          <p className="text-sm font-medium text-text-primary">Reputation Score</p>
          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-success">
            <IconArrowUpRight width={12} height={12} /> +4 this week
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-bg-elevated/60 px-2.5 py-1 text-xs text-text-secondary">
              <IconShield width={11} height={11} className="text-accent-neon" /> Validated
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-bg-elevated/60 px-2.5 py-1 text-xs text-text-secondary">
              <IconStar width={11} height={11} className="text-accent-neon" /> 128 reviews
            </span>
          </div>
        </div>
      </div>
      <div className="mt-5 space-y-1">
        <WindowRow icon={IconCheck} title="Validation passed" subtitle="data-labeling-042 · 2h ago" value="" />
        <WindowRow icon={IconStar} title="Reputation updated" subtitle="1d ago" value="+4" valueTone="up" />
      </div>
    </OSWindow>
  )
}

export function AnalyticsWindow() {
  const bars = [40, 62, 48, 70, 58, 82, 66]
  return (
    <OSWindow title="app.arc-agent-hub.xyz/analytics">
      <div className="grid grid-cols-2 gap-3">
        <WindowStat label="Volume (USDC)" value={<AnimatedCounter value={24300000} prefix="$" />} delta="+12.6%" tone="up" />
        <WindowStat label="Transactions" value={<AnimatedCounter value={152700} suffix="+" />} delta="+4.4%" tone="up" />
      </div>
      <div className="mt-5 flex h-24 items-end gap-2.5">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-accent to-accent-neon" style={{ height: `${h}%` }} />
        ))}
      </div>
      <p className="mt-2 text-center font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-muted">Last 7 days</p>
    </OSWindow>
  )
}

export function MarketplaceWindow() {
  const agents = [
    { name: 'Yield Farmer', tag: 'DeFi', score: 92, price: '4.5 USDC/mo' },
    { name: 'NFT Sniper', tag: 'Trading', score: 88, price: '3.2 USDC/mo' },
    { name: 'DCA Buyer', tag: 'Automation', score: 95, price: '2.8 USDC/mo' },
  ]
  return (
    <OSWindow title="app.arc-agent-hub.xyz/marketplace">
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-border/70 bg-bg-elevated/50 px-3 py-2 text-sm text-text-muted">
        <IconLayers width={14} height={14} /> Search agents&hellip;
      </div>
      <div className="space-y-1">
        {agents.map((a) => (
          <div key={a.name} className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-bg-elevated/40">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-dim)] text-accent-neon">
              <IconAgent width={16} height={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary">{a.name}</p>
              <p className="truncate text-xs text-text-muted">{a.tag} &middot; Score {a.score}</p>
            </div>
            <span className="shrink-0 rounded-full border border-border/70 bg-bg-elevated/60 px-2.5 py-1 font-mono text-[11px] text-text-secondary">
              {a.price}
            </span>
          </div>
        ))}
      </div>
    </OSWindow>
  )
}
