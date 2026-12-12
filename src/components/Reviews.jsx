import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { reviews } from '../data/content'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const DEMO_RATING = 4.8
const DEMO_COUNT = 127

function Stars({ value, size = 15 }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${value} yulduzdan 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          strokeWidth={1.4}
          aria-hidden="true"
          className={star <= Math.round(value) ? 'fill-gold text-gold' : 'fill-gold/15 text-gold/30'}
        />
      ))}
    </div>
  )
}

const variants = {
  enter: (direction) => ({ opacity: 0, x: direction > 0 ? 56 : -56 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction > 0 ? -56 : 56 }),
}

export default function Reviews() {
  const [[index, direction], setState] = useState([0, 0])
  const reduce = useReducedMotion()
  const review = reviews[index]

  const paginate = (step) =>
    setState(([current]) => [(current + step + reviews.length) % reviews.length, step])

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Fikrlar"
          title={
            <span id="reviews-title">
              Mehmonlar <span className="gold-text italic">nima deydi</span>
            </span>
          }
          description="Demo fikrlar asosida tayyorlangan bo‘lim. Haqiqiy sharhlar ulangandan keyin avtomatik yangilanadi."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          <Reveal direction="right">
            <div className="relative h-full overflow-hidden rounded-[1.5rem] border border-cream/10 bg-gradient-to-b from-ink-2 to-ink p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-3 py-1 text-[0.55rem] font-medium tracking-[0.2em] text-gold uppercase">
                Demo ma’lumot
              </span>

              <div className="mt-6 flex items-end gap-4">
                <span className="font-display text-6xl leading-none text-cream">
                  {DEMO_RATING.toFixed(1)}
                </span>
                <div className="pb-1">
                  <Stars value={DEMO_RATING} size={16} />
                  <p className="mt-2 text-[0.72rem] tracking-wide text-cream/40">
                    {DEMO_COUNT} ta fikr (demo)
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-2.5">
                {[
                  { label: 'Ta’m', value: 92 },
                  { label: 'Xizmat', value: 88 },
                  { label: 'Muhit', value: 95 },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className="w-16 shrink-0 text-[0.68rem] tracking-wide text-cream/40">
                      {row.label}
                    </span>
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-cream/10">
                      <motion.span
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.value}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: reduce ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
                        className="block h-full rounded-full bg-gradient-to-r from-gold/50 to-gold"
                      />
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-7 border-t border-cream/8 pt-4 text-[0.7rem] leading-relaxed text-cream/35">
                Reyting sun’iy ravishda 5.0 qilib ko‘rsatilmagan. Qiymatlar demo fikrlar
                asosida hisoblangan.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-cream/10 bg-ink-2/60 p-6 sm:p-9">
              <Quote
                size={44}
                strokeWidth={1}
                className="absolute top-6 right-6 text-gold/15 sm:top-8 sm:right-8"
                aria-hidden="true"
              />

              <div className="relative min-h-[15rem] flex-1 sm:min-h-[13rem]">
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.figure
                    key={review.id}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                    drag={reduce ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.16}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -60) paginate(1)
                      else if (info.offset.x > 60) paginate(-1)
                    }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <Stars value={review.rating} />
                    <blockquote className="mt-5 font-display text-[1.15rem] leading-relaxed text-cream/85 sm:text-[1.35rem]">
                      “{review.text}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 bg-gold/10 font-display text-sm text-gold">
                        {review.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block text-[0.85rem] tracking-wide text-cream/85">
                          {review.name}
                        </span>
                        <span className="block text-[0.7rem] text-cream/35">{review.meta}</span>
                      </span>
                      <span className="ml-auto rounded-full border border-cream/10 px-2.5 py-1 text-[0.52rem] tracking-[0.18em] text-cream/30 uppercase">
                        Demo
                      </span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-cream/8 pt-5">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Fikrlar">
                  {reviews.map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`${i + 1}-fikr`}
                      onClick={() => setState([i, i > index ? 1 : -1])}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === index ? 'w-7 bg-gold' : 'w-1.5 bg-cream/20 hover:bg-cream/40'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => paginate(-1)}
                    aria-label="Oldingi fikr"
                    className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold/60 hover:text-gold"
                  >
                    <ChevronLeft size={16} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => paginate(1)}
                    aria-label="Keyingi fikr"
                    className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold/60 hover:text-gold"
                  >
                    <ChevronRight size={16} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
