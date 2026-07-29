import { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import { motion } from 'motion/react'
import { ARC_ECOSYSTEM_MODULES } from '../landing.data'
import EcosystemNode from './EcosystemNode'

// Same distance for every node -> a true regular hexagon, per the
// "perfectly symmetrical, equal spacing" requirement. Percentages of the
// smaller container dimension, so the whole diagram scales as one shape
// on every screen size instead of nodes drifting independently.
const RADIUS_PERCENT = 34
const EASE = [0.16, 1, 0.3, 1]

/**
 * Arc Intelligence Core: Arc Core hub with the six ecosystem modules
 * arranged on a regular hexagon around it (Bridge at 12 o'clock,
 * Marketplace/AI Agents/Wallet/Trust/Payments following clockwise at
 * exactly 60 degree steps). Each node is a real navigable link.
 *
 * Entrance is sequenced (core -> connections -> nodes) rather than
 * everything fading in at once, and the six idle float animations are
 * phase-offset per node -- both read as "designed", not randomly timed.
 */
export default function ArcEcosystemDiagram({ mouseOffsetX = 0, mouseOffsetY = 0 }) {
  const containerRef = useRef(null)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [hoveredId, setHoveredId] = useState(null)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(query.matches)
    const handler = (e) => setReduceMotion(e.matches)
    query.addEventListener('change', handler)
    return () => query.removeEventListener('change', handler)
  }, [])

  const handleHoverStart = useCallback((id) => setHoveredId(id), [])
  const handleHoverEnd = useCallback(() => setHoveredId(null), [])

  const positions = useMemo(() => {
    const centerX = 50
    const centerY = 50
    return ARC_ECOSYSTEM_MODULES.map((module) => ({
      module,
      x: centerX + Math.cos(module.angle) * RADIUS_PERCENT,
      y: centerY + Math.sin(module.angle) * RADIUS_PERCENT,
    }))
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full max-w-[560px] max-h-[560px] aspect-square mx-auto"
    >
      {/* Connections: Arc Core -> each module */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          {positions.map(({ module, x, y }) => (
            <linearGradient
              key={`grad-${module.id}`}
              id={`arc-line-${module.id}`}
              gradientUnits="userSpaceOnUse"
              x1="50"
              y1="50"
              x2={x}
              y2={y}
            >
              <stop offset="0%" stopColor={module.color} stopOpacity="0.55" />
              <stop offset="100%" stopColor={module.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {positions.map(({ module, x, y }, i) => (
          <motion.line
            key={`line-${module.id}`}
            x1={50}
            y1={50}
            x2={x}
            y2={y}
            stroke={`url(#arc-line-${module.id})`}
            strokeWidth={hoveredId === module.id ? 0.55 : 0.3}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: 1,
              opacity: hoveredId === module.id ? 1 : reduceMotion ? 0.5 : [0.35, 0.55, 0.35],
            }}
            transition={
              hoveredId === module.id
                ? { duration: 0.3, ease: EASE }
                : {
                    pathLength: { duration: 0.7, delay: 0.1 + i * 0.05, ease: EASE },
                    opacity: reduceMotion
                      ? { duration: 0.4, delay: 0.1 + i * 0.05 }
                      : { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
                  }
            }
            style={{ transition: 'stroke-width 0.25s ease' }}
          />
        ))}
      </svg>

      {/* Arc Core hub -- layered breathing glow behind a glass disc */}
      <div
        className="absolute rounded-full"
        style={{
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) translate(${mouseOffsetX * 0.05}px, ${mouseOffsetY * 0.05}px)`,
          width: '21%',
          height: '21%',
        }}
      >
        {!reduceMotion && (
          <motion.div
            className="absolute -inset-3 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
        )}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative w-full h-full rounded-full flex items-center justify-center text-center"
          style={{
            background: 'radial-gradient(circle at 35% 30%, rgba(168,139,250,0.3), rgba(34,211,238,0.12) 65%, transparent 100%)',
            border: '1px solid rgba(255,255,255,0.18)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.12), 0 0 32px rgba(139,92,246,0.28)',
          }}
        >
          <motion.span
            className="text-[11px] sm:text-xs md:text-sm font-semibold text-white/95 tracking-tight px-2"
            animate={reduceMotion ? {} : { opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 3, repeat: reduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
          >
            Arc Core
          </motion.span>
        </motion.div>
      </div>

      {/* Module nodes */}
      <div className="absolute inset-0">
        {positions.map(({ module, x, y }, i) => (
          <EcosystemNode
            key={module.id}
            module={module}
            x={x}
            y={y}
            index={i}
            offsetX={mouseOffsetX}
            offsetY={mouseOffsetY}
            isHovered={hoveredId === module.id}
            onHoverStart={() => handleHoverStart(module.id)}
            onHoverEnd={handleHoverEnd}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </div>
  )
}
