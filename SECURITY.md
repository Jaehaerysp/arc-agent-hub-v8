# Security Policy

> ARC_AGENT_HUB is an independent open-source project built on Arc Network, not an official Arc or Circle product — see the [Brand Notice](./README.md#-brand-notice). Contract-level (Arc/Circle) issues should go to those teams directly; see "Scope" below.

Arc Agent Hub is a client-side, non-custodial dApp: it never holds private
keys or funds itself, and every transaction is signed by the user's own
wallet (MetaMask, Rabby, etc.). Still, we take security issues seriously —
especially anything that could put a user's wallet or funds at risk.

## Reporting a vulnerability

If you find a security issue — for example, something that could trick a
user into signing a malicious transaction, leak wallet data, or allow
injection of arbitrary script into the app — please **do not open a public
issue**. Instead:

1. Open a private security advisory on GitHub (`Security` tab → `Report a
   vulnerability`), or
2. Email the maintainers with a description of the issue, steps to
   reproduce, and its potential impact.

Please include:

- The affected page/component and, if possible, a minimal reproduction
- What you'd expect to happen vs. what actually happens
- Whether the issue depends on a specific wallet, network, or browser

We aim to acknowledge reports within a few days and will credit reporters
in the changelog once a fix ships, unless you'd prefer to stay anonymous.

## Scope

In scope:

- The Arc Agent Hub frontend (`src/`) — XSS, dependency vulnerabilities,
  unsafe handling of wallet data, misleading transaction prompts, etc.

Out of scope:

- The ERC-8004 smart contracts themselves (Identity/Reputation/Validation
  registries, ANV token) — these are deployed independently; report
  contract-level issues to the Arc/Circle team directly.
- Issues that require physical access to a user's device or an already
  compromised wallet.

## Supported versions

Only the latest `main` branch is actively maintained and receives security
fixes.

## Response headers

`vercel.json` sets a strict header baseline on every route: CSP,
`Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`,
`Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and
`Cross-Origin-Resource-Policy`.

Two things about the CSP need upkeep:

- **`script-src` uses a hash, not `'unsafe-inline'`.** The one inline
  `<script type="application/ld+json">` in `index.html` (the SEO
  structured-data block) is allowed only via a SHA-256 hash of its exact
  contents. If you edit that JSON-LD block, regenerate the hash — build
  the app, then run:

  ```js
  const fs = require('fs'), crypto = require('crypto')
  const html = fs.readFileSync('dist/index.html', 'utf8')
  const content = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
  console.log('sha256-' + crypto.createHash('sha256').update(content, 'utf8').digest('base64'))
  ```

  and swap the new value into `script-src` in `vercel.json`. A mismatched
  hash silently breaks structured data (Chrome drops the script instead of
  throwing a page error), so check DevTools → Console for a CSP violation
  after any change to that block.

- **`connect-src` is pinned to the *default* RPC/Circle endpoints**
  (`*.testnet.arc.network`, the six bridge testnet RPCs, `api.circle.com`,
  `iris-api-sandbox.circle.com`). If you deploy with custom
  `VITE_RPC_PRIMARY` / `VITE_RPC_SECONDARY` / `VITE_RPC_THIRD` /
  `VITE_RPC_FALLBACK` values (e.g. a personal QuickNode/dRPC/Blockdaemon
  URL that isn't under `arc.network`) or a custom
  `VITE_CIRCLE_SWAP_API_HOST_MATCH`, add that host to `connect-src` too —
  otherwise the browser will block those requests as CSP violations, not
  CORS errors, so they'll look like silent network failures.

`style-src` includes `'unsafe-inline'`. This is a deliberate tradeoff, not
an oversight: Motion (animation) sets `transform`/`opacity` via inline
`style` attributes, which CSP's `style-src-attr` has no nonce/hash
mechanism for on arbitrary elements. Style injection is lower severity
than script injection, so this is a standard accepted tradeoff for apps
using JS-driven animation — `script-src` has no such exception.
