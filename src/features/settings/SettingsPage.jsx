import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWalletContext } from '../../app/providers/WalletProvider'
import { useTheme } from '../../app/providers/ThemeProvider'
import { useToast } from '../../hooks/useToast'
import { CONTRACTS } from '../../contracts/registry'
import { ARC_CHAIN_ID, ARC_RPC_URL, ARC_EXPLORER_URL } from '../../chains/arc'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Panel } from '@/components/ui/panel'
import { Tabs, TabPanel } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/ui/empty-state'
import { cn } from '@/lib/utils'
import { CopyButton } from '../../ui/CopyButton'
import { shortAddr } from '../../lib/format'
import {
  IconSettings, IconSun, IconMoon, IconBell, IconWallet, IconShield, IconTools, IconBook,
} from '../../ui/icons'

const APP_VERSION = '2.0.0'
const REPO_URL = 'https://github.com/arc-network/arc-agent-hub'

const CATEGORIES = [
  { id: 'general', label: 'General' },
  { id: 'appearance', label: 'Appearance' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'wallet', label: 'Wallet' },
  { id: 'security', label: 'Security' },
  { id: 'developer', label: 'Developer' },
  { id: 'about', label: 'About' },
]

/**
 * Row primitive local to this page — replaces the legacy `.wv7-settings-row`
 * / `-label` / `-desc` / `-value` classes with Tailwind utilities, matching
 * wallet-v7.css's values exactly (space-4 gap, space-3 vertical padding,
 * 1px border, no border on the last row).
 */
function SettingsRow({ label, desc, value, action, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border last:border-b-0">
      <div>
        {label && <div className="text-sm font-medium text-text-primary">{label}</div>}
        {desc && <div className="mt-0.5 text-xs text-text-muted">{desc}</div>}
      </div>
      {(value !== undefined || children || action) && (
        <div className="inline-flex items-center gap-1.5 text-sm text-text-secondary">
          {value}
          {children}
          {action}
        </div>
      )}
    </div>
  )
}

/**
 * Settings v9 — same business logic as v7 (theme toggle, export/reset
 * activity, reset agent ID — every handler below is byte-for-byte the same
 * behavior as the version this replaces), rebuilt on the v9 Tailwind
 * primitives (Container/Section/Panel/Tabs/Button/Badge/EmptyState) instead
 * of the ds-* / wv7-* CSS classes. First full-page migration — see
 * docs/migration/06-tasks.md, task S-1.
 */
export default function SettingsPage() {
  const wallet = useWalletContext()
  const { theme, setTheme } = useTheme()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [category, setCategory] = useState('general')

  const handleExportActivity = () => {
    const blob = new Blob([JSON.stringify(wallet.activity, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `arc-agent-hub-activity-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast({ title: 'Activity exported', variant: 'success' })
  }

  const handleResetActivity = () => {
    if (confirm('Clear all local activity history? This cannot be undone.')) {
      wallet.clearActivity()
      toast({ title: 'Activity cleared', variant: 'success' })
    }
  }

  const handleResetAgent = () => {
    if (confirm('Forget your saved Agent ID on this device? On-chain data is unaffected.')) {
      wallet.setAgentId(null)
      toast({ title: 'Agent ID forgotten on this device', variant: 'success' })
    }
  }

  return (
    <Container size="narrow">
      <Section spacing="md">
        <Tabs tabs={CATEGORIES} active={category} onChange={setCategory} className="flex-wrap" />
      </Section>

      <Section spacing="md">
        <TabPanel id="general" active={category}>
          <Panel icon={<IconSettings width={18} height={18} />} title="Local Data" subtitle="Activity logged on this device only">
            <SettingsRow
              label="Export activity"
              desc="Download your activity log as JSON"
              action={<Button variant="secondary" size="sm" onClick={handleExportActivity}>Export</Button>}
            />
            <SettingsRow
              label="Reset activity"
              desc="Clear locally stored activity history"
              action={<Button variant="danger" size="sm" onClick={handleResetActivity}>Reset</Button>}
            />
          </Panel>
        </TabPanel>

        <TabPanel id="appearance" active={category}>
          <Panel icon={<IconSettings width={18} height={18} />} title="Appearance">
            <SettingsRow
              label="Theme"
              desc="Switch between dark and light mode"
              action={
                <div className="inline-flex gap-0.5 rounded-full border border-border bg-bg-elevated p-[3px]">
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors duration-150',
                      theme === 'dark' ? 'bg-gradient-to-br from-accent to-accent-2 text-white' : 'text-text-muted'
                    )}
                  >
                    <IconMoon width={13} height={13} /> Dark
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors duration-150',
                      theme === 'light' ? 'bg-gradient-to-br from-accent to-accent-2 text-white' : 'text-text-muted'
                    )}
                  >
                    <IconSun width={13} height={13} /> Light
                  </button>
                </div>
              }
            />
          </Panel>
        </TabPanel>

        <TabPanel id="notifications" active={category}>
          <Panel icon={<IconBell width={18} height={18} />} title="Notifications">
            <EmptyState
              icon={<IconBell width={22} height={22} />}
              title="Notifications aren't available yet"
              description="This app doesn't run a notification backend. In-app toasts already surface transaction results, and the Wallet page's Activity Timeline keeps a full history."
              size="sm"
            />
          </Panel>
        </TabPanel>

        <TabPanel id="wallet" active={category}>
          <Panel icon={<IconWallet width={18} height={18} />} title="Wallet" subtitle="Connection and agent identity">
            <SettingsRow
              label="Connected address"
              value={
                <span className="font-mono tabular-nums">
                  {wallet.account ? shortAddr(wallet.account) : 'Not connected'}
                </span>
              }
              action={wallet.account && <CopyButton value={wallet.account} label="" />}
            />
            <SettingsRow
              label="Network"
              value={
                wallet.isArcNetwork
                  ? <Badge variant="success" size="sm">Arc Testnet</Badge>
                  : <Badge variant="warning" size="sm">Unexpected chain</Badge>
              }
            />
            <SettingsRow
              label="Agent ID"
              value={<span className="font-mono tabular-nums">{wallet.agentId ? `#${wallet.agentId}` : 'Unregistered'}</span>}
            />
            <SettingsRow
              label="Reset agent ID"
              desc="Forget the saved agent ID on this device"
              action={
                <Button variant="danger" size="sm" onClick={handleResetAgent} disabled={!wallet.agentId}>
                  Reset
                </Button>
              }
            />
          </Panel>
        </TabPanel>

        <TabPanel id="security" active={category}>
          <Panel icon={<IconShield width={18} height={18} />} title="Security">
            <p className="mb-4 text-sm leading-relaxed text-text-secondary">
              Arc Agent Hub never stores or transmits your private key. Every transaction is
              signed inside your browser wallet extension (MetaMask, Rabby, etc.); this app only
              ever holds a read-only provider connection and the addresses/hashes it logs locally
              on this device.
            </p>
            <SettingsRow label="Signer type" value="Browser wallet only" />
            <SettingsRow label="Local storage" value="Activity log, agent ID, theme, sidebar state" />
          </Panel>
        </TabPanel>

        <TabPanel id="developer" active={category}>
          <Panel icon={<IconTools width={18} height={18} />} title="Developer" subtitle="Contract addresses and network config">
            <SettingsRow label="Chain ID" value={<span className="font-mono tabular-nums">{ARC_CHAIN_ID}</span>} />
            <SettingsRow
              label="RPC URL"
              value={<span className="font-mono tabular-nums">{ARC_RPC_URL}</span>}
              action={<CopyButton value={ARC_RPC_URL} label="" />}
            />
            <SettingsRow
              label="Explorer"
              value={
                <a
                  className="font-mono text-xs text-accent-neon border-b border-dashed border-border-hover hover:border-solid"
                  href={ARC_EXPLORER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ARC_EXPLORER_URL.replace('https://', '')} ↗
                </a>
              }
            />
            <div className="mt-2">
              {Object.values(CONTRACTS).map((c) => (
                <SettingsRow
                  key={c.address}
                  label={c.label}
                  value={
                    <span className="font-mono tabular-nums">
                      {c.address.slice(0, 10)}…{c.address.slice(-6)}
                    </span>
                  }
                  action={<CopyButton value={c.address} label="" />}
                />
              ))}
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/developer-tools')} className="mt-3">
              Open Developer Tools
            </Button>
          </Panel>
        </TabPanel>

        <TabPanel id="about" active={category}>
          <Panel icon={<IconBook width={18} height={18} />} title="About">
            <SettingsRow label="Version" value={APP_VERSION} />
            <SettingsRow label="Standard" value="ERC-8004" />
            <SettingsRow
              label="Source"
              value={
                <a
                  className="font-mono text-xs text-accent-neon border-b border-dashed border-border-hover hover:border-solid"
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              }
            />
          </Panel>
        </TabPanel>
      </Section>
    </Container>
  )
}
