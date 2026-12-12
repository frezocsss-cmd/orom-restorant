import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChefHat, HeartHandshake, Sparkles } from 'lucide-react'
import Reveal from './ui/Reveal'

const features = [
  {
    icon: ChefHat,
    title: 'Sifat',
    text: 'Har kuni yangi mahsulot. Go‘sht cho‘g‘da, non tandirda pishiriladi.',
  },
  {
    icon: HeartHandshake,
    title: 'Xizmat',
    text: 'Mehmondo‘st xodimlar, tez xizmat va har bir mehmonga e’tibor.',
  },
  {
    icon: Sparkles,
    title: 'Muhit',
    text: 'Iliq chiroqlar, keng zallar va oilaviy kechqurun uchun qulay joy.',
  },
]

export default function About() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40])
  const ySmall = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-25, 25])

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden border-y border-cream/6 bg-ink-2/40 py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute top-1/3 -left-40 -z-10 h-[380px] w-[380px] rounded-full bg-gold/8 blur-[120px]"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className="mx-auto grid w-full max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12"
      >
        <Reveal direction="right" amount={0.2} className="relative">
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-[2rem] border border-gold/15 sm:-inset-4"
              aria-hidden="true"
            />
            <motion.div
              style={{ y }}
              className="relative overflow-hidden rounded-[1.6rem] border border-cream/10"
            >
              <img
                src="/images/interior.jpg"
                alt="Orom Restoran interyeri: iliq chiroqlar va yog‘och stollar"
                loading="lazy"
                decoding="async"
                width={1100}
                height={825}
                className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              style={{ y: ySmall }}
              className="absolute -right-3 -bottom-8 w-32 overflow-hidden rounded-2xl border-[5px] border-ink shadow-[0_25px_60px_-25px_rgba(0,0,0,0.9)] sm:-right-6 sm:w-48"
            >
              <img
                src="/images/table.jpg"
                alt="Bayramona dasturxon: oltin asboblar va shamlar"
                loading="lazy"
                decoding="async"
                width={900}
                height={675}
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.div>

            <div className="glass absolute -top-5 -left-3 rounded-full px-4 py-2 text-[0.6rem] font-medium tracking-[0.22em] text-gold uppercase sm:-left-6">
              Ochiq oshxona
            </div>
          </div>
        </Reveal>

        <div className="mt-6 lg:mt-0">
          <Reveal direction="left">
            <span className="inline-flex items-center gap-3 text-[0.65rem] font-medium tracking-[0.38em] text-gold uppercase">
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
              Biz haqimizda
            </span>
          </Reveal>

          <Reveal direction="left" delay={0.08}>
            <h2
              id="about-title"
              className="mt-5 text-balance text-[clamp(2rem,4vw,3.2rem)] leading-[1.08]"
            >
              Orom — bu ta’m, mehr va <span className="gold-text italic">mehmondo‘stlik</span>
            </h2>
          </Reveal>

          <Reveal direction="left" delay={0.14}>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-cream/60">
              Orom Restoranda har bir taom an’anaviy retsept va zamonaviy taqdimot bilan
              tayyorlanadi. Go‘sht har kuni yangi keltiriladi, non esa tandirda, mehmon
              kelganda pishiriladi.
            </p>
          </Reveal>

          <Reveal direction="left" delay={0.2}>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-cream/45">
              Bizning maqsadimiz — shunchaki ovqat emas, balki uyga qaytish hissini berish.
              Shuning uchun muhit, xizmat va ta’m bir xil darajada muhim.
            </p>
          </Reveal>

          <div className="mt-10 space-y-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Reveal key={feature.title} direction="left" delay={0.26 + index * 0.08}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-cream/8 bg-ink/40 p-4 transition-all duration-400 hover:-translate-y-0.5 hover:border-gold/30 hover:bg-ink/70 sm:p-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 text-gold transition-colors duration-400 group-hover:border-gold group-hover:bg-gold/10">
                      <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-cream">{feature.title}</h3>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-cream/45">
                        {feature.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
