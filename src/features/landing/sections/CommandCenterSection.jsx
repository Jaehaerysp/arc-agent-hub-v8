import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'

// Illustrative preview only -- not wired to live metrics. Kept explicit
// per this codebase's own convention (see landing.data.js history) of
// never presenting placeholder numbers as real platform data.
const PREVIEW_STATS = [
  { label: 'Active AI Agents', value: '24', color: '#c4b5fd' },
  { label: 'Jobs Processed', value: '1.2M', color: '#67e8f9' },
  { label: 'Trust Score', value: '98.5%', color: '#6ee7b7' },
  { label: 'Bridge Volume', value: '$84.2M', color: '#fdba74' },
]

const PREVIEW_ACTIONS = [
  { label: 'Monitor Jobs', route: '/jobs' },
  { label: 'Manage Agents', route: '/agents' },
  { label: 'View Analytics', route: '/dashboard' },
]

const EASE = [0.16, 1, 0.3, 1]

export default function CommandCenterSection() {
  const navigate = useNavigate()

  return (
    <section aria-labelledby="command-center-heading" className="px-6 sm:px-8 xl:px-16 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          viewport={{ once: true, margin: '-60px' }}
          className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.015] p-6 sm:p-9"
        >
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/[0.06] rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/[0.06] rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <div className="flex items-baseline justify-between flex-wrap gap-2 mb-8 sm:mb-10">
              <h2 id="command-center-heading" className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                Arc Agent Command Center
              </h2>
              <span className="text-[11px] text-gray-400 font-medium">Illustrative preview</span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8">
              {PREVIEW_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                >
                  <p className="text-[11px] text-gray-400 mb-2 font-medium">{stat.label}</p>
                  <p className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: stat.color }}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {PREVIEW_ACTIONS.map((action) => (
                <button
                  key={action.route}
                  type="button"
                  onClick={() => navigate(action.route)}
                  className="py-3 px-4 rounded-lg border border-white/[0.08] text-[13px] font-medium text-gray-300 hover:text-white hover:border-white/20 hover:bg-white/[0.03] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
