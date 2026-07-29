import { motion } from 'motion/react'
import { ARC_ECOSYSTEM_MODULES } from '../landing.data'
import CapabilityCard from '../components/CapabilityCard'

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="px-6 sm:px-8 xl:px-16 py-24 sm:py-32 scroll-mt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto"
      >
        <div className="max-w-2xl mb-14 sm:mb-20">
          <h2
            id="capabilities-heading"
            className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight"
          >
            One core, six connected modules
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Every module in Arc Agent Hub talks to the same on-chain core &mdash; wallets, agents, and
            payments share one source of truth instead of six disconnected tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {ARC_ECOSYSTEM_MODULES.map((module, i) => (
            <CapabilityCard key={module.id} module={module} delay={i * 0.06} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
