import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import { DOCS_URL } from '../landing.data'
import AuroraBackground from '../components/AuroraBackground'
import ArcEcosystemDiagram from '../components/ArcEcosystemDiagram'

// Shared "premium" easing (Linear/Vercel-style expo-out) instead of the
// generic 'easeInOut' default, so every entrance reads intentional.
const EASE = [0.16, 1, 0.3, 1]

/**
 * Hero owns the mousemove listener and all parallax/aurora state. Kept
 * local to this section (rather than lifted to LandingPage) so a
 * mousemove tick only re-renders the hero, not the capabilities grid,
 * command center, CTA, and footer below it.
 */
export default function HeroSection() {
  const navigate = useNavigate()
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 })
  const rafId = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (rafId.current) return
      rafId.current = requestAnimationFrame(() => {
        const x = e.clientX
        const y = e.clientY
        setMousePos({ x, y })
        setParallaxOffset({
          x: ((x - window.innerWidth / 2) / window.innerWidth) * 10,
          y: ((y - window.innerHeight / 2) / window.innerHeight) * 10,
        })
        rafId.current = null
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <>
      <AuroraBackground mouseX={mousePos.x} mouseY={mousePos.y} />

      {/*
        Two-column split only from xl (1280px) up. At lg (1024px) a
        max-w-2xl text column (672px) plus a 50%-width diagram would
        overlap before either could breathe -- xl guarantees both
        columns clear space, and lg falls back to the stacked layout.
      */}
      <section className="min-h-screen flex flex-col xl:flex-row items-center justify-between gap-16 px-6 sm:px-8 xl:px-16 py-24 xl:py-20 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="w-full max-w-xl xl:max-w-lg z-20 xl:shrink-0"
        >
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full border border-white/10 bg-white/[0.04] text-[11px] font-medium text-gray-300 tracking-wide"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Live on Arc Testnet
          </motion.span>

          <motion.h1
            className="text-4xl sm:text-5xl xl:text-[3.375rem] font-bold mb-6 leading-[1.08] tracking-tight text-balance"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
          >
            <span className="bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
              Arc Agent Hub
            </span>
            <br />
            <span className="text-white">one core, six connected modules</span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg text-gray-400 mb-9 max-w-md leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
          >
            A reference implementation of ERC-8004 identity, trust, and payments on Arc Testnet.
            Wallets, bridging, marketplace, and autonomous AI agents run against one connected
            core &mdash; not six disconnected tools.
          </motion.p>

          <motion.div
            className="flex gap-3 flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
          >
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-b from-purple-500 to-purple-600 text-white text-sm font-semibold shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_8px_24px_-8px_rgba(168,85,247,0.6)] hover:shadow-[0_1px_0_0_rgba(255,255,255,0.2)_inset,0_10px_32px_-6px_rgba(168,85,247,0.75)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
            >
              Launch App
              <ArrowRight className="inline ml-2 w-4 h-4 -mt-0.5" aria-hidden="true" />
            </button>
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-xl border border-white/15 bg-white/[0.02] text-white text-sm font-semibold hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
            >
              <FileText className="inline mr-2 w-4 h-4" aria-hidden="true" />
              Documentation
            </a>
          </motion.div>
        </motion.div>

        {/* Diagram: centered block below the text below xl */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          className="flex xl:hidden w-full h-[420px] sm:h-[480px] items-center justify-center z-20"
        >
          <ArcEcosystemDiagram mouseOffsetX={parallaxOffset.x} mouseOffsetY={parallaxOffset.y} />
        </motion.div>

        {/* Diagram: side-by-side from xl up, own column so it never crowds the text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          className="hidden xl:flex flex-1 min-w-0 h-[620px] items-center justify-center"
        >
          <ArcEcosystemDiagram mouseOffsetX={parallaxOffset.x} mouseOffsetY={parallaxOffset.y} />
        </motion.div>
      </section>
    </>
  )
}
