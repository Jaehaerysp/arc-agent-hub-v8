import { memo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import {
  Wallet as IconWallet,
  Waypoints as IconBridge,
  CreditCard as IconPayments,
  Store as IconMarketplace,
  ShieldCheck as IconTrust,
  Bot as IconAgents,
  ArrowRight,
} from 'lucide-react'

const MODULE_ICONS = {
  wallet: IconWallet,
  bridge: IconBridge,
  payments: IconPayments,
  marketplace: IconMarketplace,
  trust: IconTrust,
  agents: IconAgents,
}

const EASE = [0.16, 1, 0.3, 1]

/**
 * Capability grid card. Renders from the same ARC_ECOSYSTEM_MODULES
 * entry as the hero's EcosystemNode, so title/description/route/color
 * can never drift between the two.
 */
function CapabilityCard({ module, delay = 0 }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const navigate = useNavigate()
  const Icon = MODULE_ICONS[module.id]

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: EASE }}
      onClick={() => setIsExpanded((v) => !v)}
      aria-expanded={isExpanded}
      className="group relative text-left w-full p-6 sm:p-7 rounded-2xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.14] hover:-translate-y-1 transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
      style={{ boxShadow: '0 1px 0 0 rgba(255,255,255,0.03) inset' }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
        style={{ background: `${module.color}14`, border: `1px solid ${module.color}2e` }}
      >
        <Icon className="w-5 h-5" style={{ color: module.color }} strokeWidth={1.75} />
      </div>
      <h3 className="text-white font-semibold text-[15px] mb-2 tracking-tight">{module.title}</h3>
      <p className="text-[13.5px] text-gray-400 leading-relaxed">{module.description}</p>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-white/[0.08]">
              <p className="text-xs text-gray-400 mb-3 leading-relaxed">{module.longDescription}</p>
              <span
                role="link"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation()
                  navigate(module.route)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    e.stopPropagation()
                    navigate(module.route)
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold hover:gap-2 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 rounded"
                style={{ color: module.color }}
              >
                Open {module.label} <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

export default memo(CapabilityCard)
