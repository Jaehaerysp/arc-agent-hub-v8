// Content for the trust/legal/production pages (Workstream 2): Privacy
// Policy, Terms of Service, Disclaimer, Contact, Security, About, Roadmap,
// Changelog. Kept separate from presentation for the same reason as
// src/features/landing/landing.data.js — copy can be reviewed and edited
// without touching component code, and every factual claim here is
// grounded in something that's actually true of this codebase (no
// invented data collection, no invented company details, no invented
// support channels). See README.md#-brand-notice and SECURITY.md for the
// source-of-truth documents this content summarizes.

export const LEGAL_LAST_UPDATED = 'July 27, 2026'

// --- Changelog ---
// Condensed, honest summary of CHANGELOG.md / RELEASE_NOTES.md / the
// docs/migration/ notes at the repo root — this page links to the full
// itemized history rather than duplicating it, so the two never drift.
export const CHANGELOG_ENTRIES = [
  {
    version: 'v9.0.0',
    label: 'Current',
    title: 'UI Modernization (in progress)',
    items: [
      'Introduces a Tailwind v4 + shadcn-convention component layer (src/components/ui/) alongside the existing hand-rolled design system, wired through CSS cascade layers so every unmigrated page keeps rendering pixel-identical while pages move over incrementally.',
      'No routing changes and no changes to wallet, bridge, swap, jobs, trust center, or developer-tools business logic in this pass.',
      'Adds the trust/legal/production pages this site now links from its footer: Privacy Policy, Terms of Service, Disclaimer, Contact, Security, About, Roadmap, and Changelog.',
    ],
  },
  {
    version: 'v8.0.0',
    title: 'Premium UI & Production Release',
    items: [
      'A single src/ui/design-system/ import surface (GlassCard, Panel, HeroCard, MetricCard, Grid, and more) that Marketplace, Agent Profile, Jobs, Trust Center, and Wallet are all built on.',
      'Trust Center merges the former Reputation and Validation pages into one page at /trust — trust score, validation timeline, reputation timeline, verification history, and on-chain evidence.',
      'New Wallet page at /wallet — portfolio summary, balances, network status, and transaction history.',
      'Accessibility and responsive-layout consistency pass, plus production-release scaffolding: README/CHANGELOG rewrite, CONTRIBUTING guidance, and CI workflows.',
    ],
  },
  {
    version: 'v7.0.0',
    title: 'Production Release',
    items: [
      'Jobs Platform redesigned onto the (then-new) premium design system, with a stats grid, search/filter, and an activity timeline.',
      '/reputation and /validation now redirect to the merged /trust page rather than rendering their own page.',
    ],
  },
  {
    version: 'v5.1.0',
    title: 'Stabilization & Developer Experience',
    items: [
      'No user-facing behavior changes — Vitest + React Testing Library test setup, a shared usePolling() hook, and a documentation pass across README/ARCHITECTURE/CONTRIBUTING.',
    ],
  },
  {
    version: 'v5.0.0',
    title: 'Agent Marketplace, Profile & Hire flow',
    items: [
      'Searchable, category-filterable agent Marketplace, a résumé-style Agent Profile page, and a "Hire this agent" flow that pre-fills a new job with the selected agent.',
    ],
  },
]

// --- Privacy Policy ---
export const PRIVACY_SECTIONS = [
  {
    heading: 'Overview',
    blocks: [
      {
        type: 'p',
        text: 'Arc Agent Hub ("the app", "we", "this project") is an open-source, non-custodial interface to ERC-8004 identity/reputation/validation contracts and an ERC-8183 job marketplace deployed on Arc Testnet. This policy explains what data the app does and does not collect, because it is genuinely different from a typical web application: there is no user account system and no application server that stores your personal data.',
      },
      {
        type: 'p',
        text: 'This policy applies to the Arc Agent Hub web application only. It does not apply to Arc Network, Circle, your wallet provider, or any RPC provider — each operates under its own privacy policy, linked where relevant below.',
      },
    ],
  },
  {
    heading: 'Information we do not collect',
    blocks: [
      {
        type: 'p',
        text: 'There is no sign-up flow, no email or password, no KYC form, and no server-side user database. The app never asks for your name, email address, phone number, government ID, or physical address. We do not use cookies, third-party analytics scripts, or advertising trackers of any kind — you can verify this yourself by reading the source or inspecting network requests in your browser\'s developer tools.',
      },
    ],
  },
  {
    heading: 'Information stored locally on your device',
    blocks: [
      {
        type: 'p',
        text: 'The app uses your browser\'s localStorage — never a remote database — to remember a small amount of state so the interface behaves sensibly between visits:',
      },
      {
        type: 'ul',
        items: [
          'Theme preference (light/dark), so the app doesn\'t flash the wrong theme on reload.',
          'A locally-derived activity log used by the Trust Center to summarize feedback and validation events involving your connected wallet, since the underlying registries don\'t expose a getter to read a composite score back on-chain (documented in ROADMAP.md and src/features/trust/trustAnalytics.js).',
        ],
      },
      {
        type: 'p',
        text: 'This data lives only in your browser, is never transmitted to us, and is fully within your control — clearing your browser\'s site data for this domain removes it completely.',
      },
    ],
  },
  {
    heading: 'Blockchain data',
    blocks: [
      {
        type: 'p',
        text: 'When you sign a transaction — registering an agent identity, submitting feedback, requesting validation, transferring ANV, or creating a job — that transaction and its data (your wallet address, the transaction content, and any resulting on-chain state) becomes a public, permanent record on Arc Testnet, visible to anyone via a block explorer. This is inherent to how public blockchains work, not a choice this app makes, and neither we nor anyone else can edit or delete it once confirmed.',
      },
    ],
  },
  {
    heading: 'Third parties your browser talks to directly',
    blocks: [
      {
        type: 'p',
        text: 'Using the app causes your browser to communicate directly with a small number of external services, each of which may see technical information such as your IP address or wallet address under its own privacy practices:',
      },
      {
        type: 'ul',
        items: [
          'Your wallet extension (e.g. MetaMask, Rabby) — governed entirely by that provider\'s own privacy policy; the app never has access to your private key.',
          'Arc Testnet and cross-chain bridge RPC endpoints — needed to read chain state and broadcast signed transactions.',
          'Circle\'s API, reached through this app\'s own serverless proxy (api/circle-proxy.js) for CCTP bridge/swap features — the proxy forwards only the request data required to execute the action (such as wallet address, amount, and chain IDs) and does not log or persist it server-side.',
        ],
      },
    ],
  },
  {
    heading: 'No sale of data, no advertising',
    blocks: [
      {
        type: 'p',
        text: 'We do not sell, rent, or share personal data, because we do not collect any to begin with. The app displays no advertising and no third party pays to influence anything shown in the interface.',
      },
    ],
  },
  {
    heading: "Children's privacy",
    blocks: [
      {
        type: 'p',
        text: 'This app is not directed at children and is not intended for use by anyone under the age of 18. Interacting with blockchain networks and cryptographic wallets carries financial and technical risk that requires the legal capacity to accept.',
      },
    ],
  },
  {
    heading: 'Changes to this policy',
    blocks: [
      {
        type: 'p',
        text: `This policy was last updated on ${LEGAL_LAST_UPDATED}. Because this app's source code — including this page — is public, any future change to this policy is visible as a normal, timestamped commit in the GitHub repository's history, not a silent edit.`,
      },
    ],
  },
  {
    heading: 'Contact',
    blocks: [
      {
        type: 'p',
        text: 'Questions about this policy can be raised through any of the channels on the Contact page — GitHub Issues for general questions, or a private Security Advisory for anything sensitive.',
      },
    ],
  },
]

// --- Terms of Service ---
export const TERMS_SECTIONS = [
  {
    heading: 'Acceptance of terms',
    blocks: [
      {
        type: 'p',
        text: `By accessing or using Arc Agent Hub, you agree to these Terms of Service. If you don't agree, don't use the app. These terms were last updated on ${LEGAL_LAST_UPDATED}.`,
      },
    ],
  },
  {
    heading: 'What this app is',
    blocks: [
      {
        type: 'p',
        text: 'Arc Agent Hub is a free, open-source (MIT licensed), non-custodial frontend for interacting with ERC-8004 identity, reputation, and validation smart contracts and an ERC-8183 job/agentic-commerce contract, currently deployed on Arc Testnet. The app itself never takes custody of funds, private keys, or seed phrases — every state-changing action is a transaction you sign yourself, in your own wallet.',
      },
    ],
  },
  {
    heading: 'Testnet notice — no real-world monetary value',
    blocks: [
      {
        type: 'p',
        text: 'Arc Agent Hub currently runs on Arc Testnet. ANV, test USDC, and any other token balances, transfers, or payouts shown or executed in the app are testnet assets with no real-world monetary value, and are not redeemable for anything. Do not treat any balance, quote, or transaction in this app as real financial value, and never send mainnet assets to any address referenced by this application.',
      },
    ],
  },
  {
    heading: 'Eligibility and your responsibilities',
    blocks: [
      {
        type: 'p',
        text: 'You are responsible for the security of your own wallet, private keys, and seed phrase — we have no way to recover them and no mechanism to reverse a transaction once it is confirmed on-chain. You must comply with the laws that apply to you in your jurisdiction, including any restrictions on interacting with blockchain networks or smart contracts.',
      },
    ],
  },
  {
    heading: 'No custody, no financial or investment advice',
    blocks: [
      {
        type: 'p',
        text: 'Nothing in the app, this site, or its documentation constitutes financial, investment, legal, or tax advice. Reputation scores, validation outcomes, and any metrics or figures displayed are informational only and should not be relied on to make financial decisions. See the Disclaimer page for more detail.',
      },
    ],
  },
  {
    heading: 'Smart contract and technical risk',
    blocks: [
      {
        type: 'p',
        text: 'The Identity, Reputation, and Validation registries and the ANV/job contracts this app talks to are independently deployed and immutable once live. Smart contracts, however carefully written, can contain bugs or be exploited. You interact with these contracts entirely at your own risk, and neither the maintainers of this app nor its contributors guarantee the correctness, security, or availability of the underlying contracts or the Arc Testnet network itself.',
      },
    ],
  },
  {
    heading: 'Third-party services',
    blocks: [
      {
        type: 'p',
        text: "The app relies on third-party infrastructure it does not control — your wallet provider, RPC providers, and Circle's CCTP bridge API. We are not responsible for outages, errors, or losses caused by those third-party services.",
      },
    ],
  },
  {
    heading: 'Prohibited use',
    blocks: [
      {
        type: 'p',
        text: 'You agree not to use the app for any unlawful purpose, and not to attempt to interfere with, exploit, or gain unauthorized access to the application, its infrastructure, or the smart contracts it connects to. Suspected vulnerabilities should be reported responsibly per the Security page, not exploited.',
      },
    ],
  },
  {
    heading: 'Open source license',
    blocks: [
      {
        type: 'p',
        text: 'The application, including this website, is released under the MIT License. You may use, copy, modify, and redistribute the source code subject to that license\'s terms, available in full in the LICENSE file of the GitHub repository.',
      },
    ],
  },
  {
    heading: 'Disclaimer of warranties and limitation of liability',
    blocks: [
      {
        type: 'p',
        text: 'The app and its source code are provided "AS IS", without warranty of any kind, express or implied, including but not limited to the warranties of merchantability, fitness for a particular purpose, and non-infringement, exactly as stated in the MIT License. To the fullest extent permitted by law, the maintainers and contributors are not liable for any claim, damages, or other liability arising from, out of, or in connection with the app or its use.',
      },
    ],
  },
  {
    heading: 'Changes to these terms',
    blocks: [
      {
        type: 'p',
        text: 'These terms may be updated from time to time. As with the Privacy Policy, changes are tracked as ordinary, timestamped commits in the public GitHub repository.',
      },
    ],
  },
]

// --- Disclaimer ---
export const DISCLAIMER_SECTIONS = [
  {
    heading: 'General informational purpose',
    blocks: [
      {
        type: 'p',
        text: 'Arc Agent Hub is an open-source reference implementation built to demonstrate ERC-8004 agent identity, reputation, and validation patterns on Arc Testnet, and an ERC-8183 job/agentic-commerce flow on top of it. It exists for developers to read, run, and verify — treat it as a technical reference and demonstration, not a finished commercial product or a guarantee of any outcome.',
      },
    ],
  },
  {
    heading: 'Not financial, legal, or investment advice',
    blocks: [
      {
        type: 'p',
        text: 'Nothing displayed in the app — reputation scores, validation status, reliability metrics, token balances, or any other figure — is financial, legal, investment, or tax advice, and none of it should be used as the basis for a financial decision.',
      },
    ],
  },
  {
    heading: 'Testnet — no real-world value',
    blocks: [
      {
        type: 'p',
        text: 'Every contract this app talks to — the Identity Registry, Reputation Registry, Validation Registry, ANV token, and the Agentic Commerce (ERC-8183) contract — is deployed on Arc Testnet, not Arc mainnet. Test USDC and ANV shown or transferred in the app carry no real-world monetary value and are not redeemable for anything. Never send real, mainnet assets to any address you encounter through this application.',
      },
    ],
  },
  {
    heading: 'No warranty',
    blocks: [
      {
        type: 'p',
        text: 'As stated in the MIT License covering this project, the software is provided "as is", without warranty of any kind, express or implied. Use of the app, and any smart contract interaction it initiates on your behalf via your own wallet signature, is entirely at your own risk.',
      },
    ],
  },
  {
    heading: 'Not affiliated with Arc or Circle',
    blocks: [
      {
        type: 'p',
        text: 'Arc Agent Hub is an independent open-source project built on Arc Network. Arc and Circle are trademarks of their respective owners. Arc Agent Hub is not affiliated with or endorsed by Circle, and is not an official Arc product unless explicitly stated by Arc or Circle themselves. See the full Brand Notice in the GitHub repository README for details.',
      },
    ],
  },
  {
    heading: 'Known limitations',
    blocks: [
      {
        type: 'p',
        text: 'In the interest of not overstating what the app does, two limitations are documented and worth restating here directly:',
      },
      {
        type: 'ul',
        items: [
          'The Marketplace is backed by a curated, static agent catalog rather than live on-chain discovery, because the deployed Identity Registry ABI has no enumeration function (totalSupply/tokenByIndex/ownerOf) to list every registered identity.',
          'The Trust Center\'s score and validation figures are scoped to this browser\'s local activity log, since neither the Reputation nor the Validation registry ABI exposes a getter to read a value back from chain — they are not a live, canonical, cross-device record.',
          'Any metric explicitly labeled "illustrative" on this site (for example, platform-availability or response-time figures) is example data for preview purposes, not a live status feed.',
        ],
      },
    ],
  },
  {
    heading: 'Third-party links and services',
    blocks: [
      {
        type: 'p',
        text: 'This site links to third-party resources — Arc Network documentation, block explorers, GitHub, Circle\'s API — that we do not control and are not responsible for. Their content, availability, and terms are governed entirely by their own operators.',
      },
    ],
  },
]
