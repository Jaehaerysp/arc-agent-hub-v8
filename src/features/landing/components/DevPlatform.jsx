import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  IconCheck,
  IconSearch,
  IconArrowRight,
} from '../../../ui/icons'
import { usePreviewCard } from '../../../hooks/usePreviewCard'
import { CopyButton } from '../../../ui/CopyButton'
import { staggerList, staggerItem } from './showcaseMotion'
import {
  QUICK_START_STEPS,
  CODE_EXAMPLES,
  API_ENDPOINTS,
  SDK_CARDS,
  DEV_ARCHITECTURE_FLOW,
  DOC_CATEGORIES,
  DEV_DASHBOARD_STATS,
  DEV_SDK_VERSION,
  DEV_RECENT_ACTIVITY,
  CLI_COMMANDS,
  INTEGRATIONS,
} from '../landing.data'
import { AnimatedCounter } from '../../../ui/AnimatedCounter'

/**
 * Phase 2D — Developer Experience expansion. Presentation layer only: no
 * new on-chain reads/writes, no routing changes, no touched blockchain
 * logic. Every widget here is a static/representative preview in the same
 * spirit as ShowcaseMockups.jsx / ExpansionMockups.jsx — labeled "Preview"
 * by the caller, aria-hidden where purely decorative, real interactive
 * affordances (tabs, copy button) where that's the point of the widget.
 */

// A tiny regex tokenizer — not a full grammar, just enough to color
// keywords/strings/comments/numbers so code windows don't need a new
// dependency. Falls back to plain text for anything it doesn't recognize.
const KEYWORDS = new Set([
  'import', 'from', 'export', 'const', 'let', 'var', 'async', 'await',
  'function', 'return', 'new', 'if', 'throw', 'interface', 'type',
  'console', 'app', 'post', 'get',
])

function highlight(code) {
  const pattern = /(\/\/.*$)|('.*?'|".*?"|`[\s\S]*?`)|(\b\d+(\.\d+)?\b)|([A-Za-z_$][\w$]*)/gm
  const nodes = []
  let lastIndex = 0
  let match
  let key = 0

  while ((match = pattern.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<span key={key++}>{code.slice(lastIndex, match.index)}</span>)
    }
    const [full, comment, str, num] = match
    if (comment) {
      nodes.push(<span className="tok-comment" key={key++}>{full}</span>)
    } else if (str) {
      nodes.push(<span className="tok-string" key={key++}>{full}</span>)
    } else if (num) {
      nodes.push(<span className="tok-number" key={key++}>{full}</span>)
    } else if (KEYWORDS.has(full)) {
      nodes.push(<span className="tok-keyword" key={key++}>{full}</span>)
    } else {
      nodes.push(<span key={key++}>{full}</span>)
    }
    lastIndex = pattern.lastIndex
  }
  if (lastIndex < code.length) {
    nodes.push(<span key={key++}>{code.slice(lastIndex)}</span>)
  }
  return nodes
}

// --- Quick Start ("Build in Minutes") ---

export function QuickStartFlow() {
  const shouldReduceMotion = useReducedMotion()
  const { ref, entered } = usePreviewCard()

  return (
    <div className="qsf" ref={ref}>
      {QUICK_START_STEPS.map((step, i) => (
        <div className="qsf-row" key={step.key}>
          <motion.div
            className="qsf-step"
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
            animate={shouldReduceMotion ? undefined : entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="qsf-step-icon"><step.icon width={16} height={16} /></span>
            <div className="qsf-step-body">
              <div className="qsf-step-title">{step.title}</div>
              <p className="qsf-step-desc">{step.desc}</p>
              <code className="qsf-step-code">{step.code}</code>
            </div>
          </motion.div>
          {i < QUICK_START_STEPS.length - 1 && (
            <span className={`qsf-connector${entered ? ' is-entered' : ''}`} aria-hidden="true">
              <IconArrowRight width={14} height={14} />
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

// --- Code Examples ---

export function CodeExamplesPanel() {
  const [exampleKey, setExampleKey] = useState(CODE_EXAMPLES[0].key)
  const example = CODE_EXAMPLES.find((e) => e.key === exampleKey) ?? CODE_EXAMPLES[0]
  const languages = Object.keys(example.languages)
  const [lang, setLang] = useState(languages[0])
  const activeLang = languages.includes(lang) ? lang : languages[0]
  const code = example.languages[activeLang]

  return (
    <div className="dxp-code">
      <div className="dxp-code-tabs" role="tablist" aria-label="Code examples">
        {CODE_EXAMPLES.map((e) => (
          <button
            key={e.key}
            type="button"
            role="tab"
            aria-selected={e.key === example.key}
            className={`dxp-code-tab${e.key === example.key ? ' is-active' : ''}`}
            onClick={() => {
              setExampleKey(e.key)
              setLang(Object.keys(e.languages)[0])
            }}
          >
            {e.label}
          </button>
        ))}
      </div>

      <div className="dxp-code-window">
        <div className="mock-chrome">
          <span className="mock-chrome-dot" />
          <span className="mock-chrome-dot" />
          <span className="mock-chrome-dot" />
          <div className="dxp-lang-tabs" role="tablist" aria-label="Language">
            {languages.map((l) => (
              <button
                key={l}
                type="button"
                role="tab"
                aria-selected={l === activeLang}
                className={`dxp-lang-tab${l === activeLang ? ' is-active' : ''}`}
                onClick={() => setLang(l)}
              >
                {l}
              </button>
            ))}
          </div>
          <CopyButton value={code} label="Code" />
        </div>
        <pre className="dev-code dxp-code-body"><code>{highlight(code)}</code></pre>
      </div>
    </div>
  )
}

// --- API Explorer ---

export function ApiExplorer() {
  const [selected, setSelected] = useState(0)
  const endpoint = API_ENDPOINTS[selected]

  return (
    <div className="api-explorer">
      <div className="api-explorer-list" role="tablist" aria-label="API endpoints">
        {API_ENDPOINTS.map((ep, i) => (
          <button
            key={ep.path + ep.method}
            type="button"
            role="tab"
            aria-selected={i === selected}
            className={`api-endpoint-row${i === selected ? ' is-active' : ''}`}
            onClick={() => setSelected(i)}
          >
            <span className={`api-method api-method-${ep.method.toLowerCase()}`}>{ep.method}</span>
            <span className="api-path">{ep.path}</span>
          </button>
        ))}
      </div>

      <div className="api-explorer-detail">
        <div className="api-detail-head">
          <span className={`api-method api-method-${endpoint.method.toLowerCase()}`}>{endpoint.method}</span>
          <span className="api-path mono">{endpoint.path}</span>
          <span className="api-status-badge">
            <IconCheck width={11} height={11} /> {endpoint.statusCode}
          </span>
          <span className="api-response-time">{endpoint.responseTimeMs}ms</span>
        </div>
        <p className="api-detail-desc">{endpoint.desc}</p>

        <div className="api-detail-row">
          <span className="api-detail-label">Authentication</span>
          <code className="api-detail-value mono">{endpoint.auth}</code>
        </div>

        <div className="api-detail-block">
          <div className="api-detail-block-head">
            <span>Request</span>
            <CopyButton value={endpoint.request} label="Request" />
          </div>
          <pre className="dev-code"><code>{highlight(endpoint.request)}</code></pre>
        </div>

        <div className="api-detail-block">
          <div className="api-detail-block-head">
            <span>Response</span>
            <CopyButton value={endpoint.response} label="Response" />
          </div>
          <pre className="dev-code"><code>{highlight(endpoint.response)}</code></pre>
        </div>
      </div>
    </div>
  )
}

// --- SDK Showcase ---

export function SdkShowcase() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="sdk-grid"
      variants={shouldReduceMotion ? undefined : staggerList({ staggerChildren: 0.07 })}
      initial={shouldReduceMotion ? undefined : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'show'}
      viewport={{ once: true, amount: 0.2 }}
    >
      {SDK_CARDS.map((sdk) => (
        <motion.div className="sdk-card" key={sdk.key} variants={shouldReduceMotion ? undefined : staggerItem}>
          <div className="sdk-card-head">
            <span className="sdk-card-icon"><sdk.icon width={16} height={16} /></span>
            <span className={`sdk-status-badge sdk-status-${sdk.status.toLowerCase()}`}>{sdk.status}</span>
          </div>
          <div className="sdk-card-title">{sdk.name}</div>
          <p className="sdk-card-desc">{sdk.desc}</p>
          <div className="sdk-card-install">
            <code>{sdk.install}</code>
            <CopyButton value={sdk.install} label="Install" />
          </div>
          <ul className="sdk-card-features">
            {sdk.features.map((f) => (
              <li key={f}><IconCheck width={12} height={12} /> {f}</li>
            ))}
          </ul>
          <a className="sdk-card-link" href="https://docs.arc.network" target="_blank" rel="noreferrer">
            Read the docs <IconArrowRight width={12} height={12} />
          </a>
        </motion.div>
      ))}
    </motion.div>
  )
}

// --- Architecture visualization (developer-focused flow) ---

export function DevArchitectureFlow() {
  const shouldReduceMotion = useReducedMotion()
  const { ref, entered } = usePreviewCard()

  return (
    <div className="dev-arch-flow" ref={ref}>
      {DEV_ARCHITECTURE_FLOW.map((node, i) => (
        <div className="dev-arch-row" key={node.key}>
          <motion.div
            className="dev-arch-node"
            initial={shouldReduceMotion ? undefined : { opacity: 0, x: -12 }}
            animate={shouldReduceMotion ? undefined : entered ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="dev-arch-node-title">{node.title}</span>
            <span className="dev-arch-node-desc">{node.desc}</span>
          </motion.div>
          {i < DEV_ARCHITECTURE_FLOW.length - 1 && (
            <span className={`dev-arch-connector${entered ? ' is-entered' : ''}`} aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  )
}

// --- Documentation preview ---

export function DocsPreview() {
  const [active, setActive] = useState(DOC_CATEGORIES[0].key)
  const category = DOC_CATEGORIES.find((c) => c.key === active) ?? DOC_CATEGORIES[0]

  return (
    <div className="docs-preview">
      <div className="mock-chrome">
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-url">docs.arc.network</span>
      </div>
      <div className="docs-preview-body">
        <aside className="docs-preview-sidebar" aria-label="Documentation categories">
          <div className="docs-search" aria-hidden="true">
            <IconSearch width={13} height={13} />
            <span>Search docs…</span>
          </div>
          <nav>
            {DOC_CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                className={`docs-nav-item${c.key === active ? ' is-active' : ''}`}
                onClick={() => setActive(c.key)}
              >
                <c.icon width={14} height={14} /> {c.title}
              </button>
            ))}
          </nav>
        </aside>
        <div className="docs-preview-main">
          <div className="docs-preview-main-title">{category.title}</div>
          <ul className="docs-item-list">
            {category.items.map((item) => (
              <li key={item}>
                <IconArrowRight width={12} height={12} /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// --- Developer dashboard preview ---

export function DevDashboardPreview() {
  const { ref, entered } = usePreviewCard()

  return (
    <div className="dev-dash" ref={ref}>
      <div className="mock-chrome">
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-url">app.arc-agent-hub.xyz/developer</span>
        <span className="dev-dash-version">SDK {DEV_SDK_VERSION}</span>
      </div>
      <div className="dev-dash-stats">
        {DEV_DASHBOARD_STATS.map((stat) => (
          <div className="dev-dash-tile" key={stat.key}>
            <div className="dev-dash-tile-value mono">
              {entered ? (
                <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
              ) : (
                '0'
              )}
            </div>
            <div className="dev-dash-tile-label">{stat.label}</div>
          </div>
        ))}
      </div>
      <div className="dev-dash-activity">
        <div className="dev-dash-activity-title">Recent Activity</div>
        {DEV_RECENT_ACTIVITY.map((item) => (
          <div className="dev-dash-activity-row" key={item.key}>
            <span className="dev-dash-activity-icon"><item.icon width={13} height={13} /></span>
            <span className="dev-dash-activity-text">{item.text}</span>
            <span className="dev-dash-activity-meta">{item.meta}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- CLI terminal ---

export function CliTerminal() {
  const shouldReduceMotion = useReducedMotion()
  const { ref, entered } = usePreviewCard()

  return (
    <div className="cli-terminal" ref={ref}>
      <div className="mock-chrome">
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-dot" />
        <span className="mock-chrome-url">zsh \u2014 arc-agent-hub</span>
      </div>
      <motion.div
        className="cli-body"
        variants={shouldReduceMotion ? undefined : staggerList({ staggerChildren: 0.35, delayChildren: 0.1 })}
        initial={shouldReduceMotion ? undefined : 'hidden'}
        animate={shouldReduceMotion ? undefined : entered ? 'show' : 'hidden'}
      >
        {CLI_COMMANDS.map((line, i) => (
          <motion.div className="cli-line" key={i} variants={shouldReduceMotion ? undefined : staggerItem}>
            <div className="cli-cmd">
              <span className="cli-prompt">$</span>
              <span className={`cli-typed${entered && !shouldReduceMotion ? ' is-typing' : ''}`}>{line.cmd}</span>
            </div>
            <div className="cli-out">{line.out}</div>
          </motion.div>
        ))}
        <span className="cli-caret" aria-hidden="true" />
      </motion.div>
    </div>
  )
}

// --- Integrations ---

export function IntegrationsGrid() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="integrations-grid"
      variants={shouldReduceMotion ? undefined : staggerList({ staggerChildren: 0.05 })}
      initial={shouldReduceMotion ? undefined : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'show'}
      viewport={{ once: true, amount: 0.2 }}
    >
      {INTEGRATIONS.map((it) => (
        <motion.div className="integration-card" key={it.key} variants={shouldReduceMotion ? undefined : staggerItem}>
          <span className="integration-icon"><it.icon width={16} height={16} /></span>
          <div className="integration-name">{it.name}</div>
          <p className="integration-desc">{it.desc}</p>
          <span className="integration-status">
            <span className="integration-status-dot" /> {it.status}
          </span>
        </motion.div>
      ))}
    </motion.div>
  )
}
