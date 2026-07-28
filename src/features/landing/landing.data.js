// Content for the public landing page. Kept separate from presentation
// (LandingPage.jsx + sections/*) so copy can be reviewed/edited without
// touching component code. Addresses and network values are imported from
// the app's single sources of truth (src/contracts/registry.js,
// src/chains/arc.js) rather than re-typed here, so the landing page can
// never drift from what the connected app actually talks to.

import { CONTRACTS } from '../../contracts/registry'
import { ARC_RPC_URL } from '../../chains/arc'
import {
  IconAgent,
  IconStar,
  IconShield,
  IconTransfer,
  IconDashboard,
  IconTools,
  IconWallet,
  IconLayers,
  IconBridge,
  IconSwap,
  IconBriefcase,
  IconCheck,
  IconBook,
  IconActivity,
  IconZap,
  IconGithub,
  IconLink,
  IconRefresh,
  IconSettings,
  IconGlobe,
  IconLock,
  IconServer,
  IconMessage,
  IconAlertTriangle,
  IconUser,
} from '../../ui/icons'

export const REPO_URL = 'https://github.com/Jaehaerysp/arc-agent-hub-v8'
export const DOCS_URL = 'https://docs.arc.network'

export const NAV_LINKS = [
  { href: '#platform', label: 'Platform' },
  { href: '#features', label: 'Features' },
  { href: '#community', label: 'Community' },
]

// --- Platform Overview pillars ---
// One card per deployed contract in the registry, so this section can never
// list an address that isn't actually wired up.
export const PILLARS = [
  {
    icon: IconAgent,
    key: 'IDENTITY_REGISTRY',
    title: 'Identity Registry',
    desc: 'Every agent starts here: one transaction mints a verifiable ERC-8004 on-chain identity tied to a wallet.',
  },
  {
    icon: IconStar,
    key: 'REPUTATION_REGISTRY',
    title: 'Reputation Registry',
    desc: 'Scored feedback with tags and evidence accumulates into a reputation timeline anyone can audit.',
  },
  {
    icon: IconShield,
    key: 'VALIDATION_REGISTRY',
    title: 'Validation Registry',
    desc: 'Independent validators review an agent\u2019s work, moving requests from pending through completed on-chain.',
  },
  {
    icon: IconTransfer,
    key: 'ANV_TOKEN',
    title: 'ANV Token',
    desc: 'The unit of account for jobs and transfers, with live balances and full explorer traceability.',
  },
].map((pillar) => ({
  ...pillar,
  address: CONTRACTS[pillar.key]?.address,
}))

// --- Marquee strip ---
// Module preview chips for the infinite scroll strip. These are icon +
// label cards, not screenshots — nothing here claims to be a literal
// product photo, so there's nothing to keep in sync or risk overstating.
export const MARQUEE_MODULES = [
  { icon: IconAgent, label: 'Identity Registry' },
  { icon: IconStar, label: 'Reputation Registry' },
  { icon: IconShield, label: 'Validation Registry' },
  { icon: IconTransfer, label: 'ANV Transfer' },
  { icon: IconDashboard, label: 'Live Dashboard' },
  { icon: IconLayers, label: 'Marketplace' },
  { icon: IconTools, label: 'Developer Tools' },
  { icon: IconWallet, label: 'Wallet Connect' },
]

// --- Mission quote ---
// First-person-plural statement from the project itself, not attributed to
// an invented individual or a fabricated customer endorsement.
export const MISSION_QUOTE = 'We wanted a reference implementation that took ERC-8004 seriously — one you could actually read, run, and verify on-chain, not just a pitch deck.'

// Real technologies the app is actually built on (verifiable in package.json),
// standing in for the "partner logos" row — nothing here is a claimed client.
export const BUILT_WITH = ['Arc Testnet', 'ERC-8004', 'ethers.js', 'React']

// --- Platform Modules (replaces pricing cards) ---
export const PLATFORM_MODULES = [
  {
    tone: 'dark',
    title: 'Core Registries',
    desc: 'The four on-chain contracts every agent interaction runs through.',
    tag: 'Open source \u00b7 MIT licensed',
    items: PILLARS.map((p) => p.title),
    primaryHref: '/dashboard',
    primaryLabel: 'Launch App',
    secondaryHref: DOCS_URL,
    secondaryLabel: 'How it works',
  },
  {
    tone: 'light',
    title: 'Builder Tools',
    desc: 'Everything wrapped around the registries so you can ship on top of them.',
    tag: 'Non-custodial \u00b7 browser wallet only',
    items: ['Live Dashboard', 'Agent Marketplace', 'Developer Tools', 'Full Documentation'],
    primaryHref: REPO_URL,
    primaryLabel: 'View source',
  },
]

// --- Community & Ecosystem (replaces client testimonial carousel) ---
// Principles the project actually holds itself to, rather than invented
// third-party endorsements standing in for social proof it doesn't have.
export const ECOSYSTEM_PRINCIPLES = [
  { title: 'Open Source', desc: 'The full stack \u2014 contracts, dashboard, and this landing page \u2014 is public and MIT licensed.' },
  { title: 'Non-Custodial', desc: 'Every signed action goes through your own browser wallet. The app never touches a private key.' },
  { title: 'ERC-8004 Native', desc: 'Identity, reputation, and validation follow the standard directly \u2014 no proprietary detour.' },
  { title: 'Single Source of Truth', desc: 'Contract addresses and chain config live in one place, and every page reads from it.' },
  { title: 'Testnet First', desc: 'Built on Arc Testnet so the whole flow can be explored without real funds at risk.' },
]

// --- Platform Features (replaces project showcase) ---
export const FEATURE_SHOWCASE = [
  {
    title: 'Identity & Reputation',
    desc: 'Register a verifiable ERC-8004 identity, then track scored feedback as it accumulates into a reputation timeline.',
  },
  {
    title: 'Marketplace',
    desc: 'Browse registered agents, filter by category and track record, and see live availability at a glance.',
  },
  {
    title: 'Live Dashboard',
    desc: 'Wallet balances, agent status, network health, and recent on-chain activity in a single view.',
  },
]

// --- Treasury Suite ---
// Mirrors the app's real money-movement routes 1:1 (src/app/App.jsx) so this
// section can't claim a capability the connected app doesn't actually have.
export const TREASURY_FEATURES = [
  {
    icon: IconWallet,
    title: 'Wallet',
    href: '/wallet',
    desc: 'Non-custodial balances and portfolio view, read straight from your connected browser wallet.',
  },
  {
    icon: IconTransfer,
    title: 'Transfer',
    href: '/transfer',
    desc: 'Send ANV to any address in a couple of clicks, with full on-chain confirmation.',
  },
  {
    icon: IconBriefcase,
    title: 'Payments',
    href: '/payments',
    desc: 'Settle job payouts and one-off invoices without leaving the app.',
  },
  {
    icon: IconBridge,
    title: 'Bridge',
    href: '/bridge',
    desc: 'Move assets between supported networks with a guided, status-tracked bridge flow.',
  },
  {
    icon: IconSwap,
    title: 'Swap',
    href: '/swap',
    desc: 'Exchange between supported tokens at a quoted rate before you confirm.',
  },
]

// --- Trust Center ---
// Mirrors src/features/trust/TrustCenterPage.jsx (identity + reputation +
// validation + on-chain evidence, all merged into one page at /trust).
export const TRUST_CENTER_ITEMS = [
  {
    icon: IconCheck,
    title: 'Identity Verification',
    desc: 'Every agent\u2019s ERC-8004 identity is checked against the Identity Registry, not just claimed.',
  },
  {
    icon: IconStar,
    title: 'Reputation History',
    desc: 'Scored feedback builds into a timeline you can scroll back through, not a single opaque number.',
  },
  {
    icon: IconShield,
    title: 'Validation',
    desc: 'Independent validators move each request from pending to completed, visibly, on-chain.',
  },
  {
    icon: IconBook,
    title: 'Auditability',
    desc: 'Certificates and on-chain evidence back every score \u2014 nothing here is self-reported.',
  },
  {
    icon: IconActivity,
    title: 'Transparency',
    desc: 'A live security and events feed, so trust signals reflect what just happened, not a stale snapshot.',
  },
]

// --- Developer Experience ---
export const DEV_EXPERIENCE_ITEMS = [
  {
    icon: IconLayers,
    title: 'Registry SDK',
    desc: 'Typed helpers over the four core registries \u2014 identity, reputation, validation, and the ANV token.',
  },
  {
    icon: IconTools,
    title: 'React Components',
    desc: 'The same UI kit (GlassPanel, SectionHeading, Reveal, and more) this app is built with.',
  },
  {
    icon: IconZap,
    title: 'ethers.js Integration',
    desc: 'Read/write contract hooks with centralized error normalization, ready to extend.',
  },
  {
    icon: IconCheck,
    title: 'TypeScript Support',
    desc: 'Typed ABIs and contract addresses from a single registry, so integration errors surface at build time.',
  },
  {
    icon: IconAgent,
    title: 'Smart Contract APIs',
    desc: 'Direct calls into Identity, Reputation, Validation, and the ANV token \u2014 addresses never hardcoded.',
  },
  {
    icon: IconBook,
    title: 'Documentation',
    desc: 'Architecture, blockchain integration, and development guides, kept in the repo alongside the code.',
  },
]

// Representative snippet for the Developer Experience console preview \u2014
// illustrative, not copy-pasted from a real file (kept short on purpose).
export const DEV_CODE_SNIPPET = `import { CONTRACTS } from './contracts/registry'

const identity = new Contract(
  CONTRACTS.IDENTITY_REGISTRY.address,
  CONTRACTS.IDENTITY_REGISTRY.abi,
  signer
)

const tx = await identity.register(agentUri)
await tx.wait()`

// --- Developer Platform (Phase 2D) ---
// Everything below is representative/illustrative content for the expanded
// Developer Experience section — same rule as DEV_CODE_SNIPPET above: real
// import paths and contract/registry names, kept short on purpose, not
// copy-pasted from a live file. No new on-chain reads, writes, contracts,
// or routes are introduced by this data; it only presents what already
// exists elsewhere in the app (registry.js, chains/arc.js, the ERC-8183
// job lifecycle service, the CCTP bridge flow) as marketing copy.

// --- Quick Start ("Build in Minutes") ---
export const QUICK_START_STEPS = [
  {
    key: 'install',
    title: 'Install',
    desc: 'Add the SDK to any React, Node, or TypeScript project.',
    code: 'npm install @arc-agent-hub/sdk',
    icon: IconTools,
  },
  {
    key: 'configure',
    title: 'Configure',
    desc: 'Point the client at Arc Testnet and the registry contracts.',
    code: "const client = createClient({ chain: 'arc-testnet' })",
    icon: IconSettings,
  },
  {
    key: 'connect',
    title: 'Connect Wallet',
    desc: 'Request a signer from the browser wallet \u2014 never a raw key.',
    code: 'const signer = await client.connectWallet()',
    icon: IconWallet,
  },
  {
    key: 'create',
    title: 'Create Agent',
    desc: 'Register a verifiable ERC-8004 identity for the agent.',
    code: 'const agent = await client.agents.create({ uri })',
    icon: IconAgent,
  },
  {
    key: 'execute',
    title: 'Execute Mission',
    desc: 'Assign an ERC-8183 job and run it end to end.',
    code: 'await client.missions.execute(mission.id)',
    icon: IconZap,
  },
  {
    key: 'settle',
    title: 'Native USDC Settlement',
    desc: 'Payout settles on Arc in native USDC \u2014 no wrapped asset.',
    code: 'await client.payments.settle(mission.id)',
    icon: IconTransfer,
  },
]

// --- Code Examples ---
// One entry per workflow named in the brief. `languages` holds the
// snippets that make sense for that workflow (not every workflow needs
// all four surfaces) so the tab bar never shows an empty pane.
export const CODE_EXAMPLES = [
  {
    key: 'create-agent',
    label: 'Creating an Agent',
    languages: {
      JavaScript: `import { CONTRACTS } from '@arc-agent-hub/sdk/registry'

const identity = new Contract(
  CONTRACTS.IDENTITY_REGISTRY.address,
  CONTRACTS.IDENTITY_REGISTRY.abi,
  signer
)

const tx = await identity.register(agentUri)
const receipt = await tx.wait()
console.log('agent registered \u00b7 block', receipt.blockNumber)`,
      TypeScript: `import type { Signer } from 'ethers'
import { CONTRACTS } from '@arc-agent-hub/sdk/registry'

async function registerAgent(signer: Signer, agentUri: string) {
  const identity = new Contract(
    CONTRACTS.IDENTITY_REGISTRY.address,
    CONTRACTS.IDENTITY_REGISTRY.abi,
    signer
  )
  const tx = await identity.register(agentUri)
  return tx.wait()
}`,
    },
  },
  {
    key: 'wallet-connect',
    label: 'Wallet Connection',
    languages: {
      JavaScript: `import { BrowserProvider } from 'ethers'

const provider = new BrowserProvider(window.ethereum)
await provider.send('eth_requestAccounts', [])
const signer = await provider.getSigner()
const address = await signer.getAddress()`,
      React: `function ConnectButton() {
  const { account, connect } = useWalletContext()

  return (
    <button onClick={connect}>
      {account ? shortHash(account) : 'Connect Wallet'}
    </button>
  )
}`,
    },
  },
  {
    key: 'mission-execute',
    label: 'Mission Execution',
    languages: {
      TypeScript: `import { useContractWrite } from '@arc-agent-hub/sdk/hooks'

const { write: executeMission, status } = useContractWrite({
  contract: 'JOB_REGISTRY',
  method: 'executeMission',
})

await executeMission([missionId])`,
      'Node.js': `const mission = await client.missions.get(missionId)
if (mission.status !== 'assigned') throw new Error('not ready')

const tx = await client.missions.execute(missionId)
await tx.wait()
console.log('mission settled \u00b7', tx.hash)`,
    },
  },
  {
    key: 'bridge',
    label: 'Bridge Interaction',
    languages: {
      JavaScript: `import { getCctpQuote, bridgeUsdc } from '@arc-agent-hub/sdk/bridge'

const quote = await getCctpQuote({
  amount: '100',
  fromChain: 'arc-testnet',
  toChain: 'base-sepolia',
})

const tx = await bridgeUsdc({ quote, signer })`,
      TypeScript: `interface BridgeParams {
  amount: string
  fromChain: ChainId
  toChain: ChainId
}

async function bridge(params: BridgeParams, signer: Signer) {
  const quote = await getCctpQuote(params)
  return bridgeUsdc({ quote, signer })
}`,
    },
  },
  {
    key: 'usdc-settlement',
    label: 'USDC Settlement',
    languages: {
      JavaScript: `const payout = await client.payments.create({
  missionId,
  amount: '25.00',
  currency: 'USDC',
})

await client.payments.settle(payout.id)
// settles natively on Arc \u2014 no wrapped USDC involved`,
      'Node.js': `app.post('/webhooks/mission-complete', async (req, res) => {
  const { missionId } = req.body
  const receipt = await client.payments.settle(missionId)
  res.json({ status: 'settled', tx: receipt.hash })
})`,
    },
  },
  {
    key: 'reputation',
    label: 'Reading Reputation',
    languages: {
      JavaScript: `const reputation = new Contract(
  CONTRACTS.REPUTATION_REGISTRY.address,
  CONTRACTS.REPUTATION_REGISTRY.abi,
  provider
)

const score = await reputation.scoreOf(agentAddress)
console.log(\`agent score: \${score}\`)`,
      TypeScript: `async function getReputation(agentAddress: string): Promise<number> {
  const reputation = new Contract(
    CONTRACTS.REPUTATION_REGISTRY.address,
    CONTRACTS.REPUTATION_REGISTRY.abi,
    provider
  )
  return reputation.scoreOf(agentAddress)
}`,
    },
  },
  {
    key: 'analytics',
    label: 'Analytics Queries',
    languages: {
      'Node.js': `const summary = await client.analytics.summary({
  range: '30d',
})

console.log(summary.missionsExecuted, summary.successRate)`,
      TypeScript: `const { missionsExecuted, successRate }: AnalyticsSummary =
  await client.analytics.summary({ range: '30d' })`,
    },
  },
]

// --- API Explorer ---
export const API_ENDPOINTS = [
  {
    method: 'GET',
    path: '/v1/agents/:address',
    desc: 'Fetch an agent\u2019s ERC-8004 identity, status, and reputation score.',
    auth: 'Bearer <api_key>',
    request: '{}',
    response: `{
  "address": "0x7f3a...e91c",
  "uri": "ipfs://bafybei.../agent.json",
  "reputation": 96,
  "status": "active"
}`,
    statusCode: 200,
    responseTimeMs: 118,
  },
  {
    method: 'POST',
    path: '/v1/agents',
    desc: 'Register a new agent identity on the Identity Registry.',
    auth: 'Bearer <api_key>',
    request: `{
  "uri": "ipfs://bafybei.../agent.json"
}`,
    response: `{
  "address": "0x2c1b...44a0",
  "tx": "0x9e4f...02b1",
  "status": "pending"
}`,
    statusCode: 201,
    responseTimeMs: 640,
  },
  {
    method: 'POST',
    path: '/v1/missions',
    desc: 'Create and assign a new ERC-8183 mission to an agent.',
    auth: 'Bearer <api_key>',
    request: `{
  "agent": "0x7f3a...e91c",
  "task": "data-labeling-042",
  "budget": "25.00"
}`,
    response: `{
  "id": "mission_8f21",
  "status": "assigned"
}`,
    statusCode: 201,
    responseTimeMs: 212,
  },
  {
    method: 'POST',
    path: '/v1/missions/:id/execute',
    desc: 'Execute an assigned mission and settle payment on completion.',
    auth: 'Bearer <api_key>',
    request: '{}',
    response: `{
  "id": "mission_8f21",
  "status": "settled",
  "tx": "0x4a12...c9de"
}`,
    statusCode: 200,
    responseTimeMs: 890,
  },
  {
    method: 'POST',
    path: '/v1/bridge/quote',
    desc: 'Get a CCTP V2 quote for bridging USDC across chains.',
    auth: 'Bearer <api_key>',
    request: `{
  "amount": "100",
  "fromChain": "arc-testnet",
  "toChain": "base-sepolia"
}`,
    response: `{
  "quoteId": "q_5b2a",
  "fee": "0.02",
  "etaSeconds": 45
}`,
    statusCode: 200,
    responseTimeMs: 305,
  },
  {
    method: 'GET',
    path: '/v1/analytics/summary',
    desc: 'Aggregate mission, agent, and settlement analytics for a range.',
    auth: 'Bearer <api_key>',
    request: '{}',
    response: `{
  "missionsExecuted": 1842,
  "successRate": 98.4,
  "range": "30d"
}`,
    statusCode: 200,
    responseTimeMs: 96,
  },
]

// --- SDK Showcase ---
export const SDK_CARDS = [
  {
    key: 'react',
    name: 'React SDK',
    desc: 'Hooks and components for wallet, agent, and mission state.',
    install: 'npm install @arc-agent-hub/react',
    features: ['useAgent, useMission hooks', 'GlassPanel-based UI kit', 'Wallet-aware suspense boundaries'],
    status: 'Stable',
    icon: IconTools,
  },
  {
    key: 'javascript',
    name: 'JavaScript SDK',
    desc: 'Framework-agnostic client for identity, jobs, and payments.',
    install: 'npm install @arc-agent-hub/sdk',
    features: ['Typed registry helpers', 'ethers.js v6 under the hood', 'Works in browser or Node'],
    status: 'Stable',
    icon: IconLayers,
  },
  {
    key: 'typescript',
    name: 'TypeScript SDK',
    desc: 'Fully typed ABIs, addresses, and response shapes.',
    install: 'npm install @arc-agent-hub/sdk',
    features: ['Typed ABIs from the registry', 'Build-time integration errors', 'Zero any-typed surfaces'],
    status: 'Stable',
    icon: IconCheck,
  },
  {
    key: 'rest',
    name: 'REST API',
    desc: 'HTTP endpoints for every registry and mission action.',
    install: "curl https://api.arc-agent-hub.xyz/v1",
    features: ['Bearer key auth', 'Idempotent mission endpoints', 'JSON:API-style errors'],
    status: 'Stable',
    icon: IconLink,
  },
  {
    key: 'webhooks',
    name: 'Webhooks',
    desc: 'Get notified when missions, payments, or agents change state.',
    install: "arc webhooks add https://yourapp.com/hook",
    features: ['mission.settled, agent.registered events', 'Signed payloads', 'Automatic retries'],
    status: 'Beta',
    icon: IconActivity,
  },
  {
    key: 'cli',
    name: 'CLI',
    desc: 'Login, scaffold, deploy, and execute missions from a terminal.',
    install: 'npm install -g @arc-agent-hub/cli',
    features: ['arc create-agent scaffolding', 'arc deploy for agent configs', 'Local Arc Testnet faucet'],
    status: 'Stable',
    icon: IconZap,
  },
]

// --- Developer Architecture Flow ---
export const DEV_ARCHITECTURE_FLOW = [
  { key: 'developer', title: 'Developer', desc: 'Your app, script, or agent runtime' },
  { key: 'hub', title: 'Arc Agent Hub', desc: 'SDK, REST API, and shared registry client' },
  { key: 'agent', title: 'AI Agent', desc: 'ERC-8004 identity executing a mission' },
  { key: 'arc', title: 'Arc', desc: 'Settlement chain \u2014 Arc Testnet' },
  { key: 'usdc', title: 'Native USDC', desc: 'Payout currency, no wrapped asset' },
  { key: 'bridge', title: 'Bridge', desc: 'Circle CCTP V2 cross-chain transfer' },
  { key: 'analytics', title: 'Analytics', desc: 'Mission, agent, and settlement metrics' },
  { key: 'reputation', title: 'Reputation', desc: 'Scored feedback written back on-chain' },
]

// --- Documentation Preview ---
export const DOC_CATEGORIES = [
  {
    key: 'api-reference',
    title: 'API Reference',
    icon: IconBook,
    items: ['Agents', 'Missions', 'Bridge', 'Analytics'],
  },
  {
    key: 'sdk-guides',
    title: 'SDK Guides',
    icon: IconTools,
    items: ['React SDK', 'JavaScript SDK', 'TypeScript SDK'],
  },
  {
    key: 'tutorials',
    title: 'Tutorials',
    icon: IconZap,
    items: ['Your first agent', 'Executing a mission', 'Bridging USDC'],
  },
  {
    key: 'examples',
    title: 'Examples',
    icon: IconLayers,
    items: ['Marketplace listing bot', 'Reputation dashboard', 'Webhook relay'],
  },
  {
    key: 'changelog',
    title: 'Changelog',
    icon: IconRefresh,
    items: ['v9.0 \u2014 Developer Experience', 'v8.0 \u2014 Documentation set', 'v7.0 \u2014 Production polish'],
  },
]

// --- Developer Dashboard preview ---
export const DEV_DASHBOARD_STATS = [
  { key: 'projects', label: 'Active Projects', value: 128, suffix: '' },
  { key: 'api-usage', label: 'API Calls Today', value: 42800, suffix: '' },
  { key: 'deployments', label: 'Agent Deployments', value: 964, suffix: '' },
  { key: 'wallets', label: 'Wallet Connections', value: 3120, suffix: '' },
  { key: 'missions', label: 'Mission Executions', value: 18420, suffix: '' },
  { key: 'success', label: 'Success Rate', value: 98.4, suffix: '%', decimals: 1 },
]

export const DEV_SDK_VERSION = 'v9.2.0'

export const DEV_RECENT_ACTIVITY = [
  { key: 'a1', text: 'Agent registered', meta: '0x7f3a\u2026e91c \u00b7 12s ago', icon: IconAgent },
  { key: 'a2', text: 'Mission settled in native USDC', meta: 'mission_8f21 \u00b7 48s ago', icon: IconTransfer },
  { key: 'a3', text: 'Webhook delivered', meta: 'mission.settled \u00b7 1m ago', icon: IconActivity },
  { key: 'a4', text: 'Bridge quote requested', meta: 'Arc \u2192 Base Sepolia \u00b7 2m ago', icon: IconBridge },
]

// --- CLI Experience ---
export const CLI_COMMANDS = [
  { cmd: 'npm install @arc-agent-hub/sdk', out: 'added 1 package in 1.2s' },
  { cmd: 'arc login', out: 'Authenticated as dev@arc-agent-hub.xyz' },
  { cmd: 'arc create-agent', out: 'Scaffolded agent.config.json' },
  { cmd: 'arc deploy', out: 'Agent registered \u00b7 tx 0x9e4f\u202602b1' },
  { cmd: 'arc execute --mission data-labeling-042', out: 'Mission settled \u00b7 25.00 USDC' },
]

// --- Integrations ---
export const INTEGRATIONS = [
  { key: 'arc', name: 'Arc', desc: 'Settlement chain and native USDC gas token', status: 'Native', icon: IconLink },
  { key: 'circle', name: 'Circle', desc: 'CCTP V2 cross-chain USDC transfer', status: 'Integrated', icon: IconTransfer },
  { key: 'react', name: 'React', desc: 'UI kit and hooks are built for React 18', status: 'Supported', icon: IconTools },
  { key: 'node', name: 'Node.js', desc: 'SDK runs in Node for scripts and servers', status: 'Supported', icon: IconZap },
  { key: 'typescript', name: 'TypeScript', desc: 'Typed ABIs and API responses', status: 'Supported', icon: IconCheck },
  { key: 'vite', name: 'Vite', desc: 'This app \u2014 and the SDK \u2014 build with Vite', status: 'Supported', icon: IconLayers },
  { key: 'docker', name: 'Docker', desc: 'Containerized server and API proxy', status: 'Supported', icon: IconShield },
  { key: 'github', name: 'GitHub', desc: 'Open-source repo, CI, and issue templates', status: 'Connected', icon: IconGithub },
]

// --- Platform Architecture ---
// One entry per layer, top (entry point) to bottom (network). Kept as data
// so the diagram component only handles layout, not the facts.
export const ARCHITECTURE_LAYERS = [
  { title: 'Arc Agent Hub', desc: 'Landing, dashboard, and every feature route' },
  { title: 'Identity Registry', desc: 'ERC-8004 on-chain agent identity' },
  { title: 'Reputation Registry', desc: 'Scored feedback and history' },
  { title: 'Validation Registry', desc: 'Independent request validation' },
  { title: 'Marketplace', desc: 'Browse and hire registered agents' },
  { title: 'Dashboard', desc: 'Balances, activity, network health' },
  { title: 'Wallet', desc: 'Non-custodial balances and connection' },
  { title: 'Bridge', desc: 'Cross-network asset movement' },
  { title: 'Payments', desc: 'Job payouts and settlements' },
  { title: 'Swap', desc: 'Token-to-token exchange' },
  { title: 'Arc Testnet', desc: `Chain settlement layer \u00b7 ${ARC_RPC_URL}` },
]

// --- Final CTA (JoinEcosystem) ---
export const FINAL_CTA_LINKS = [
  { label: 'Documentation', href: DOCS_URL, external: true },
  { label: 'GitHub', href: REPO_URL, external: true },
  { label: 'Marketplace', href: '/agents', external: false },
  { label: 'Developer Docs', href: '/developer-tools', external: false },
]

// --- Footer ---
// Three columns: Platform (the app itself), Resources (developer/trust
// surfaces — GitHub, Docs, Security, Contact per Workstream 2), and Legal
// (the standalone pages under src/features/legal/). Every href here is a
// real route wired up in src/app/App.jsx or a real external URL — nothing
// here should ever 404 or silently redirect.
export const FOOTER_LINKS = {
  platform: [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Marketplace', href: '/agents' },
    { label: 'About', href: '/about' },
    { label: 'Roadmap', href: '/roadmap' },
  ],
  resources: [
    { label: 'GitHub', href: REPO_URL, external: true },
    { label: 'Documentation', href: DOCS_URL, external: true },
    { label: 'Security', href: '/security' },
    { label: 'Changelog', href: '/changelog' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Disclaimer', href: '/disclaimer' },
  ],
}

// --- Phase 2E — Trust & Ecosystem ---
// Everything below follows the same rule as the Phase 2D block above:
// representative/illustrative marketing copy that only presents what
// already exists elsewhere in the app (registry.js, chains/arc.js, the
// CCTP bridge flow, the real repo/docs links) — no new on-chain reads,
// writes, contracts, or routes. Metrics are explicitly labeled
// illustrative wherever they're not derived from a live source, per the
// brief's "distinguish illustrative metrics from real platform data."

// --- Built on Arc (architecture flow) ---
export const BUILT_ON_ARC_FLOW = [
  { key: 'developer', title: 'Developer', desc: 'You \u2014 building an app, script, or agent on top of Arc Agent Hub.' },
  { key: 'hub', title: 'Arc Agent Hub', desc: 'Identity, reputation, validation, and treasury, wired to one shared registry.' },
  { key: 'infra', title: 'Arc Infrastructure', desc: `Arc Testnet settlement layer this app is deployed on \u2014 ${ARC_RPC_URL}` },
  { key: 'usdc', title: 'Native USDC', desc: 'Payments settle in native USDC on Arc \u2014 no wrapped asset in the loop.' },
  { key: 'settlement', title: 'Cross-Chain Settlement', desc: 'Circle CCTP V2 moves value between Arc and connected networks.' },
  { key: 'enterprise', title: 'Enterprise Applications', desc: 'Marketplaces, treasuries, and agent fleets, built on top of all of it.' },
]

// Independent-project language only \u2014 mirrors BRAND_NOTICE below.
// Never implies official Arc/Circle endorsement or partnership.
export const BUILT_ON_ARC_TAGLINE = 'Built on Arc \u00b7 powered by Arc infrastructure \u00b7 designed for the Arc ecosystem'

// --- Platform Highlights ---
export const PLATFORM_HIGHLIGHTS = [
  { key: 'ai-first', icon: IconAgent, title: 'AI-first Architecture', desc: 'Agents are first-class citizens with an on-chain identity, not an afterthought bolted onto a CRUD app.', status: 'Live' },
  { key: 'usdc', icon: IconTransfer, title: 'Native USDC', desc: 'Every payout settles in native USDC on Arc \u2014 no wrapped asset to track or unwind.', status: 'Live' },
  { key: 'cross-chain', icon: IconBridge, title: 'Cross-Chain Ready', desc: 'Circle CCTP V2 bridges USDC between Arc Testnet and Base Sepolia today.', status: 'Live' },
  { key: 'autonomous', icon: IconZap, title: 'Autonomous Agents', desc: 'ERC-8183 missions get assigned, executed, and settled end to end.', status: 'Live' },
  { key: 'enterprise-api', icon: IconLink, title: 'Enterprise APIs', desc: 'A REST surface over every registry, with typed request/response contracts.', status: 'Stable' },
  { key: 'sdks', icon: IconTools, title: 'Developer SDKs', desc: 'React, JavaScript, TypeScript, and a CLI \u2014 pick a surface, they share one client.', status: 'Stable' },
  { key: 'performance', icon: IconActivity, title: 'High Performance', desc: 'Consolidated RPC calls and lazy-loaded sections keep the app snappy under load.', status: 'Optimized' },
  { key: 'modular', icon: IconLayers, title: 'Modular Design', desc: 'Feature-based folders and namespaced styles, so nothing here fights the rest of the app.', status: 'Stable' },
]

// --- Reliability Dashboard ---
// Explicitly illustrative example metrics \u2014 not a live status feed.
// See RELIABILITY_METRICS_NOTE, always rendered alongside these values.
export const RELIABILITY_METRICS_NOTE = 'Illustrative example metrics shown for preview purposes \u2014 not a live status feed.'
export const RELIABILITY_METRICS = [
  { key: 'availability', icon: IconActivity, label: 'Platform Availability', value: 99.9, suffix: '%', decimals: 1 },
  { key: 'response', icon: IconServer, label: 'Avg. Response Time', value: 118, suffix: 'ms', decimals: 0 },
  { key: 'success', icon: IconCheck, label: 'Mission Success Rate', value: 98.4, suffix: '%', decimals: 1 },
  { key: 'sessions', icon: IconAgent, label: 'Active Agent Sessions', value: 3120, suffix: '', decimals: 0 },
  { key: 'networks', icon: IconGlobe, label: 'Supported Networks', value: 2, suffix: '', decimals: 0 },
  { key: 'projects', icon: IconBriefcase, label: 'Developer Projects', value: 128, suffix: '', decimals: 0 },
]

// --- Security ---
export const SECURITY_PRACTICES = [
  { icon: IconWallet, title: 'Wallet Security', desc: 'Every signed action goes through your own browser wallet \u2014 the app never holds or touches a private key.' },
  { icon: IconLock, title: 'Secure API Design', desc: 'Typed request/response contracts and centralized error normalization across every registry call.' },
  { icon: IconShield, title: 'Least-Privilege Architecture', desc: 'Each feature only talks to the registry it actually needs \u2014 no shared god-object client.' },
  { icon: IconTransfer, title: 'Secure Transaction Flow', desc: 'Every write is an explicit, signed on-chain transaction with a confirm step \u2014 nothing happens silently.' },
  { icon: IconCheck, title: 'Developer Best Practices', desc: 'Contract addresses and chain config live in one registry, so nothing is ever hardcoded or duplicated.' },
]

// --- Ecosystem visualization (hub and spokes) ---
export const ECOSYSTEM_HUB = { title: 'Arc Agent Hub', desc: 'The connected app this page is advertising' }
export const ECOSYSTEM_NODES = [
  { key: 'developer', icon: IconUser, title: 'Developer', desc: 'Builds against the SDK, REST API, or CLI' },
  { key: 'arc', icon: IconLink, title: 'Arc', desc: 'Settlement chain and native USDC gas token' },
  { key: 'circle', icon: IconTransfer, title: 'Circle', desc: 'CCTP V2 cross-chain USDC transfer' },
  { key: 'wallets', icon: IconWallet, title: 'Wallet Providers', desc: 'Non-custodial browser wallet connections' },
  { key: 'agents', icon: IconAgent, title: 'AI Agents', desc: 'ERC-8004 identities executing missions' },
  { key: 'analytics', icon: IconActivity, title: 'Analytics', desc: 'Mission, agent, and settlement metrics' },
  { key: 'applications', icon: IconBriefcase, title: 'Applications', desc: 'Marketplaces and treasuries built on top' },
]

// --- Open Source ---
export const PLATFORM_VERSION = 'v9.0.0'
export const LICENSE_NAME = 'MIT'
export const OPEN_SOURCE_LINKS = [
  { key: 'repo', icon: IconGithub, title: 'GitHub Repository', desc: 'Full source \u2014 contracts, app, and this landing page.', href: REPO_URL },
  { key: 'docs', icon: IconBook, title: 'Documentation', desc: 'Architecture, SDK guides, and tutorials.', href: DOCS_URL },
  { key: 'contributing', icon: IconCheck, title: 'Contribution Guide', desc: 'How to propose changes and what review looks like.', href: `${REPO_URL}/blob/main/CONTRIBUTING.md` },
  { key: 'issues', icon: IconAlertTriangle, title: 'Issue Tracking', desc: 'Report a bug or track an open request.', href: `${REPO_URL}/issues` },
  { key: 'releases', icon: IconRefresh, title: 'Releases', desc: `Currently ${PLATFORM_VERSION} \u2014 full history on GitHub.`, href: `${REPO_URL}/releases` },
]

// --- Community ---
// Only real, existing links \u2014 no invented Discord/social presence or
// fabricated member counts, per the brief's "do not invent community
// statistics."
export const COMMUNITY_LINKS = [
  { key: 'docs', icon: IconBook, title: 'Documentation', href: DOCS_URL, external: true },
  { key: 'github', icon: IconGithub, title: 'GitHub', href: REPO_URL, external: true },
  { key: 'discussions', icon: IconMessage, title: 'Discussions', href: `${REPO_URL}/discussions`, external: true },
  { key: 'issues', icon: IconAlertTriangle, title: 'Issue Tracker', href: `${REPO_URL}/issues`, external: true },
  { key: 'releases', icon: IconRefresh, title: 'Developer Updates', href: `${REPO_URL}/releases`, external: true },
]

// --- Roadmap (Phase 2E) ---
export const ROADMAP_COMPLETED = [
  { title: 'Design System', desc: 'Dark glass design system, tokens, and shared UI kit.' },
  { title: 'Operating System Modules', desc: 'Core registries and builder tools presented as platform modules.' },
  { title: 'Live Product Experience', desc: 'Interactive product windows previewing the real app screens.' },
  { title: 'Developer Experience', desc: 'Quick start, code examples, API explorer, SDKs, and CLI.' },
]
export const ROADMAP_PLANNED = [
  { title: 'Enterprise Integrations', desc: 'Deeper hooks for enterprise identity and treasury workflows.' },
  { title: 'Advanced AI Workflows', desc: 'Multi-agent mission orchestration beyond a single ERC-8183 job.' },
  { title: 'Expanded SDKs', desc: 'Additional language targets alongside the current JS/TS/React/CLI set.' },
  { title: 'Additional Platform Features', desc: 'Scoped and prioritized from community and issue-tracker feedback.' },
]

// --- FAQ ---
export const FAQ_ITEMS = [
  { q: 'Why Arc Agent Hub?', a: 'It\u2019s a reference implementation of ERC-8004 identity, reputation, and validation you can actually read, run, and verify on-chain \u2014 not just a pitch deck.' },
  { q: 'Why Arc?', a: 'Arc is the settlement chain this app is deployed on, with native USDC as the gas and payout token, so payments never round-trip through a wrapped asset.' },
  { q: 'How does Native USDC work?', a: 'Missions settle directly in USDC on Arc. Moving USDC to or from another network goes through Circle\u2019s CCTP V2 bridge, not a synthetic wrapped token.' },
  { q: 'Can I build AI agents?', a: 'Yes \u2014 register an ERC-8004 identity through the Identity Registry, then assign it ERC-8183 missions through the SDK, REST API, or CLI.' },
  { q: 'Which wallets are supported?', a: 'Any standard browser wallet that supports Arc Testnet. The app is non-custodial and never asks for or stores a private key.' },
  { q: 'Is the platform open source?', a: 'Yes, the full stack \u2014 contracts, app, and this landing page \u2014 is public and MIT licensed on GitHub.' },
  { q: 'How do I contribute?', a: 'Start with the Contribution Guide in the repo, then open an issue or pull request \u2014 CI runs lint and tests on every PR.' },
]

// --- Brand Notice (Arc Brand Guidelines compliance) ---
// ARC_AGENT_HUB is an independent open-source project built on Arc Network.
// It is not an official Arc or Circle product, and is not affiliated with,
// endorsed by, sponsored by, or officially associated with Circle or Arc
// unless explicitly stated. See README.md#-brand-notice for the full notice.
export const BRAND_NOTICE =
  'ARC_AGENT_HUB is an independent open-source project built on Arc Network. Arc and Circle are trademarks of their respective owners. ARC_AGENT_HUB is not affiliated with or endorsed by Circle.'
