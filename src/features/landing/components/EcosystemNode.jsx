import { memo } from 'react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import {
  Wallet as IconWallet,
  Waypoints as IconBridge,
  CreditCard as IconPayments,
  Store as IconMarketplace,
  ShieldCheck as IconTrust,
  Bot as IconAgents,
} from 'lucide-react'

const MODULE_ICONS = {
  wallet: IconWallet,
  bridge: IconBridge,
  payments: IconPayments,
  marketplace: IconMarketplace,
  trust: IconTrust,
  agents: IconAgents,
}

/**
 * One glassmorphism module card on the Arc Intelligence Core diagram.
 * Memoized: with six of these re-rendering on every mousemove-driven
 * parallax tick from the parent, keeping each node a pure function of
 * its own props avoids a full six-node re-render per animation frame.
 *
 * The hover description renders as its own absolutely-positioned
 * tooltip rather than expanding the card's box -- six cards resizing
 * independently on hover was the single biggest source of visual
 * clutter in the diagram; a fixed card footprint reads far calmer.
 */
function EcosystemNode({ module, x, y, index = 0, offsetX = 0, offsetY = 0, isHovered, onHoverStart, onHoverEnd, reduceMotion }) {
  const navigate = useNavigate()
  const Icon = MODULE_ICONS[module.id]

  const handleActivate = () => navigate(module.route)

  return (
    <motion.div
      role="link"
      tabIndex={0}
      aria-label={`Open ${module.title}`}
      className="absolute pointer-events-auto cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 rounded-2xl"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) translate(${offsetX * 0.08}px, ${offsetY * 0.08}px)`,
        willChange: 'transform',
        zIndex: isHovered ? 20 : 10,
      }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.25 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      onClick={handleActivate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleActivate()
        }
      }}
    >
      {/* Card -- fixed footprint, never resizes on hover */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : { y: isHovered ? -4 : [0, -4, 0], scale: isHovered ? 1.06 : 1 }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : isHovered
              ? { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
              : { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.35 }
        }
        className="relative w-[88px] sm:w-24 md:w-28 rounded-2xl"
        style={{
          filter: isHovered
            ? `drop-shadow(0 8px 24px ${module.color}4d)`
            : 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.25))',
          transition: 'filter 0.35s ease',
        }}
      >
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: `linear-gradient(135deg, rgba(255, 255, 255, ${isHovered ? 0.1 : 0.05}) 0%, rgba(255, 255, 255, ${isHovered ? 0.04 : 0.015}) 100%)`,
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: `1px solid rgba(255, 255, 255, ${isHovered ? 0.22 : 0.1})`,
            boxShadow: isHovered
              ? `inset 0 0 0 1px ${module.color}26, inset 0 0 20px ${module.color}1f`
              : 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
            transition: 'all 0.35s ease',
          }}
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${module.color}, transparent)`,
            opacity: isHovered ? 0.9 : 0.35,
            transition: 'opacity 0.35s ease',
          }}
        />
        <div className="relative py-4 sm:py-5 flex flex-col items-center gap-2">
          <Icon
            className="w-5 h-5 sm:w-[22px] sm:h-[22px]"
            style={{
              color: module.color,
              filter: isHovered ? `drop-shadow(0 0 8px ${module.color}99)` : 'none',
              transition: 'filter 0.35s ease',
            }}
            strokeWidth={1.75}
          />
          <p className="text-[11px] sm:text-xs font-semibold text-white/90 text-center leading-none tracking-tight">
            {module.label}
          </p>
        </div>
      </motion.div>

      {/* Description tooltip -- own layer below the card, never affects card sizing/position */}
      <motion.div
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -4 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-max max-w-[160px] pointer-events-none"
        aria-hidden="true"
      >
        <div className="px-2.5 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-center">
          <p className="text-[10px] text-gray-300 leading-snug">{module.description}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default memo(EcosystemNode)
