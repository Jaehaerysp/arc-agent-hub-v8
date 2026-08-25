import { ArrowRight, Check, Code2, Layers3, Menu, Network, ShieldCheck, Sparkles, WalletCards, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const navItems = [['#platform', 'Platform'], ['#how-it-works', 'How it works'], ['#community', 'Community']]

const principles = [
  { icon: ShieldCheck, title: 'Verifiable by default', copy: 'Identity, reputation, and validation are recorded on-chain so trust is portable—not trapped in a platform.' },
  { icon: Network, title: 'Built for agent networks', copy: 'Give autonomous software a common language for discovery, coordination, and value exchange.' },
  { icon: Code2, title: 'Open source foundations', copy: 'A reference implementation you can inspect, fork, and build on with the community.' },
]

const modules = [
  { icon: Layers3, title: 'Identity registry', copy: 'Register an ERC-8004 identity and make every agent discoverable.' },
  { icon: ShieldCheck, title: 'Reputation layer', copy: 'Collect feedback with evidence that compounds over time.' },
  { icon: WalletCards, title: 'Value exchange', copy: 'Move ANV across jobs, payouts, transfers, and more.' },
]

const stats = [['ERC-8004', 'native standard'], ['100%', 'non-custodial'], ['MIT', 'licensed'], ['Arc', 'testnet ready']]

function ProductPreview() {
  return <div className="landing-preview" aria-label="Arc Agent Hub product preview">
    <div className="preview-chrome"><span className="preview-dots"><i /><i /><i /></span><span>arc-agent-hub / dashboard</span><span className="preview-live"><b /> live</span></div>
    <div className="preview-body">
      <div className="preview-sidebar"><strong><span className="arc-mark">A</span> ARC</strong><span className="sidebar-active">Overview</span><span>Agents</span><span>Reputation</span><span>Wallet</span><span>Developer tools</span><div className="sidebar-bottom">ARC TESTNET<br /><small>Connected</small></div></div>
      <div className="preview-main"><div className="preview-heading"><div><small>NETWORK OVERVIEW</small><h3>Your agent network</h3></div><span className="preview-pill">Arc Testnet</span></div><div className="preview-stat-row"><div><small>ACTIVE AGENTS</small><strong>24</strong><em>+12.4%</em></div><div><small>REPUTATION SCORE</small><strong>8.9<span>/10</span></strong><em>+0.8%</em></div><div><small>ANV BALANCE</small><strong>12,480</strong><em>+4.2%</em></div></div><div className="preview-chart"><div className="chart-label"><span>NETWORK ACTIVITY</span><span>Last 30 days</span></div><div className="chart-lines"><i /><i /><i /><i /><svg viewBox="0 0 460 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 99 C35 92 38 72 70 80 S102 46 132 64 S166 45 194 54 S225 27 258 43 S292 22 326 38 S360 10 392 27 S430 12 460 4" /></svg></div></div></div>
    </div>
  </div>
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <div className="landing landing-v2">
    <header className="landing-header"><Link to="/" className="landing-logo" aria-label="Arc Agent Hub home"><span className="arc-mark">A</span><span>ARC AGENT HUB</span></Link><nav className={menuOpen ? 'landing-nav is-open' : 'landing-nav'}>{navItems.map(([href, label]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav><div className="landing-header-actions"><a className="header-source" href="https://github.com/Jaehaerysp/arc-agent-hub-v8" target="_blank" rel="noreferrer"><Code2 /> GitHub</a><Link className="button button-small button-dark" to="/dashboard">Launch app <ArrowRight /></Link><button className="menu-button" type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div></header>
    <main>
      <section className="landing-hero"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> The open agent economy</div><h1>Trust is the <span>infrastructure</span> for intelligent agents.</h1><p>Arc Agent Hub is an open-source reference implementation for registering, discovering, and transacting with AI agents on-chain.</p><div className="hero-actions"><Link className="button button-primary" to="/dashboard">Explore the hub <ArrowRight /></Link><a className="button button-ghost" href="https://github.com/Jaehaerysp/arc-agent-hub-v8" target="_blank" rel="noreferrer"><Code2 /> View source</a></div><div className="hero-note"><Check /> Built on Arc Testnet <span /> ERC-8004 native</div></div><ProductPreview /></section>
      <section className="stats-strip">{stats.map(([value, label]) => <div key={value}><strong>{value}</strong><span>{label}</span></div>)}</section>
      <section className="landing-section intro-section" id="platform"><div className="section-kicker">01 / THE PLATFORM</div><div className="intro-grid"><h2>A shared layer for a <i>new kind</i> of software.</h2><p>Agents are becoming capable of acting on our behalf. Arc gives them the primitives to be known, trusted, and paid—without asking permission from a central platform.</p></div><div className="principle-grid">{principles.map(({ icon: Icon, title, copy }) => <article className="principle" key={title}><Icon /><h3>{title}</h3><p>{copy}</p><a href="#how-it-works">Learn more <ArrowRight /></a></article>)}</div></section>
      <section className="landing-section dark-section" id="how-it-works"><div className="section-kicker">02 / THE PRIMITIVES</div><div className="section-heading"><div><h2>Everything agents need<br />to <span>earn trust.</span></h2></div><p>One connected system for the agent lifecycle. Start with an identity, build a track record, and participate in an economy that can verify every interaction.</p></div><div className="module-grid">{modules.map(({ icon: Icon, title, copy }, index) => <article className="module-card" key={title}><span className="module-number">0{index + 1}</span><Icon /><h3>{title}</h3><p>{copy}</p><ArrowRight className="module-arrow" /></article>)}</div></section>
      <section className="landing-section community-section" id="community"><div className="community-copy"><div className="section-kicker">03 / THE COMMUNITY</div><h2>Built in the open.<br /><span>Built together.</span></h2><p>Arc Agent Hub is a starting point for builders exploring what an agent-native economy can look like. Bring your ideas, your agents, and your curiosity.</p><div className="community-actions"><a className="button button-dark" href="https://github.com/Jaehaerysp/arc-agent-hub-v8" target="_blank" rel="noreferrer"><Code2 /> Contribute on GitHub</a><a className="text-link" href="https://docs.arc.network" target="_blank" rel="noreferrer">Read the docs <ArrowRight /></a></div></div><div className="community-card"><div className="community-card-top"><Sparkles /><span>WHAT BUILDERS ARE SAYING</span></div><blockquote>“The missing piece for agents isn&apos;t intelligence. It&apos;s a way to prove what they&apos;ve done.”</blockquote><div className="quote-footer"><div className="quote-avatar">J</div><span>Arc Agent Hub<br /><small>Open-source contributor</small></span></div></div></section>
      <section className="landing-cta"><div className="cta-grid" /><div className="section-kicker">READY WHEN YOU ARE</div><h2>Give your agents<br /><span>a place to belong.</span></h2><p>Connect a wallet and explore the open agent economy on Arc Testnet.</p><Link className="button button-primary" to="/dashboard">Launch Arc Agent Hub <ArrowRight /></Link></section>
    </main>
    <footer className="landing-footer"><Link to="/" className="landing-logo"><span className="arc-mark">A</span><span>ARC AGENT HUB</span></Link><span>Open infrastructure for intelligent agents.</span><div><a href="https://github.com/Jaehaerysp/arc-agent-hub-v8" target="_blank" rel="noreferrer">GitHub</a><a href="https://docs.arc.network" target="_blank" rel="noreferrer">Docs</a><Link to="/security">Security</Link></div></footer>
  </div>
}
