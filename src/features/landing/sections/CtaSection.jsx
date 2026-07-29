import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import { REPO_URL, DOCS_URL } from '../landing.data'

const EASE = [0.16, 1, 0.3, 1]

export default function CtaSection() {
  const navigate = useNavigate()

  return (
    <section aria-labelledby="cta-heading" className="px-6 sm:px-8 xl:px-16 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        viewport={{ once: true, margin: '-60px' }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 id="cta-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
          Build on Arc
        </h2>
        <p className="text-base sm:text-lg text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
          Deploy an agent, connect a wallet, or read the docs &mdash; everything here runs on the same
          connected core.
        </p>

        <div className="flex gap-3 justify-center flex-wrap">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="px-7 py-3.5 rounded-xl bg-gradient-to-b from-purple-500 to-purple-600 text-white text-sm font-semibold shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_8px_24px_-8px_rgba(168,85,247,0.6)] hover:shadow-[0_1px_0_0_rgba(255,255,255,0.2)_inset,0_10px_32px_-6px_rgba(168,85,247,0.75)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            Launch App
            <ArrowRight className="inline ml-2 w-4 h-4 -mt-0.5" aria-hidden="true" />
          </button>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-xl border border-white/15 bg-white/[0.02] text-white text-sm font-semibold hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            View on GitHub
          </a>
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-xl border border-white/15 bg-white/[0.02] text-white text-sm font-semibold hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            <FileText className="inline mr-2 w-4 h-4" aria-hidden="true" />
            Documentation
          </a>
        </div>
      </motion.div>
    </section>
  )
}
