import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { DOCS_URL } from '../landing.data'

export default function LandingNavbar() {
  const navigate = useNavigate()

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Primary"
      className="flex items-center justify-between px-6 sm:px-8 xl:px-16 h-16 sm:h-[68px] border-b border-white/[0.08] backdrop-blur-xl sticky top-0 z-30 bg-[#0a0e27]/75"
    >
      <span className="text-[15px] sm:text-base font-semibold tracking-tight bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
        Arc Agent Hub
      </span>
      <div className="flex items-center gap-1 sm:gap-2">
        <a
          href="#capabilities"
          className="hidden sm:inline px-3 py-2 rounded-lg text-[13px] font-medium text-gray-400 hover:text-white hover:bg-white/[0.05] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
        >
          Features
        </a>
        <a
          href={DOCS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-2 rounded-lg text-[13px] font-medium text-gray-400 hover:text-white hover:bg-white/[0.05] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
        >
          Docs
        </a>
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="ml-2 px-4 py-2 rounded-lg bg-white text-[#0a0e27] text-[13px] font-semibold hover:bg-white/90 active:scale-[0.97] transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
        >
          Launch App
        </button>
      </div>
    </motion.nav>
  )
}
