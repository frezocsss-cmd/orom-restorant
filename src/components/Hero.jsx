import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown, Clock, Sparkles } from 'lucide-react'
import { site } from '../data/site'
import Button from './ui/Button'

const EASE = [0.22, 1, 0.36, 1]

export default function Hero({ onBook }) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 110])
  const contentY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 60])
  const overlayOpacity = useTransform(scrollY, [0, 600], [0.55, 0.85])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.11, delayChildren: 0.15 } },
  }
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.85, ease: EASE } },
  }

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10 h-[118%]">
        <motion.img
          src="/images/hero.jpg"
          alt="Orom Restoran zali: issiq chiroqlar va bayramona dasturxon"
          width={1392}
          height={752}
          fetchPriority="high"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.14 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0.4 : 2.2, ease: EASE }}
          className="h-full w-full object-cover object-center"
        />
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/70" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            style={{ y: contentY }}
            className="lg:col-span-8"
          >
            <motion.p
              variants={item}
              className="inline-flex items-center gap-3 rounded-full border border-gold/25 bg-ink/40 px-4 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.34em] text-gold/90 backdrop-blur-md"
            >
              <Sparkles size={12} strokeWidth={1.6} aria-hidden="true" />
              Milliy oshxona · Premium muhit
            </motion.p>

            <h1
              id="hero-title"
              className="mt-7 font-display text-[clamp(3.3rem,10.5vw,7.4rem)] leading-[0.94] tracking-[-0.02em]"
            >
              <motion.span variants={item} className="block overflow-hidden">
                <span className="block">Orom</span>
              </motion.span>
              <motion.span variants={item} className="mt-1 block">
                <span className="gold-text italic">Restoran</span>
              </motion.span>
            </h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-balance text-base leading-relaxed text-cream/70 sm:text-lg"
            >
              Mazali taomlar, iliq muhit va unutilmas kayfiyat bir joyda!
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <Button href="#menu" size="lg" icon={<ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />}>
                Menyuni ko‘rish
              </Button>
              <Button href="#about" size="lg" variant="outline">
                Biz haqimizda
              </Button>
              <button
                type="button"
                onClick={onBook}
                className="group inline-flex items-center gap-2 px-2 py-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-cream/60 transition-colors hover:text-gold"
              >
                Stolni bron qilish
                <span className="h-px w-6 bg-current transition-all duration-300 group-hover:w-9" aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.8, ease: EASE }}
            className="lg:col-span-4 lg:justify-self-end"
          >
            <div className="glass w-full max-w-xs rounded-[1.4rem] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.3em] text-gold">
                <Clock size={13} strokeWidth={1.6} aria-hidden="true" />
                Ish vaqti
              </div>
              <p className="mt-3 font-display text-3xl leading-none text-cream">
                {site.hours.open}
                <span className="mx-2 text-gold/60">—</span>
                {site.hours.close}
              </p>
              <p className="mt-2 text-[0.78rem] tracking-wide text-cream/50">{site.hours.days}</p>
              {site.isHoursDemo ? (
                <p className="mt-4 border-t border-cream/10 pt-3 text-[0.65rem] leading-relaxed text-cream/35">
                  Ish vaqti — demo ma’lumot, tasdiqlanishi kerak.
                </p>
              ) : null}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#menu"
        aria-label="Menyu bo‘limiga o‘tish"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/40 transition-colors hover:text-gold sm:flex"
      >
        <span className="text-[0.55rem] uppercase tracking-[0.4em]">Scroll</span>
        <motion.span
          animate={reduce ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} strokeWidth={1.4} aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  )
}
