import { motion, useReducedMotion } from 'framer-motion'

export default function Preloader() {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ink"
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative grid h-20 w-20 place-items-center rounded-full border border-gold/30"
      >
        <span className="absolute inset-2 rounded-full border border-gold/10" />
        <span className="font-display text-3xl gold-text">O</span>
      </motion.div>

      <div className="mt-8 overflow-hidden">
        <motion.p
          initial={{ y: 22 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-sm uppercase tracking-[0.6em] text-cream/70"
        >
          Orom
        </motion.p>
      </div>

      <div className="mt-6 h-px w-40 overflow-hidden bg-cream/10">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: reduce ? 0.1 : 1.2, ease: 'easeInOut' }}
          className="h-full w-full bg-gradient-to-r from-gold/40 via-gold to-gold-soft"
        />
      </div>
    </motion.div>
  )
}
