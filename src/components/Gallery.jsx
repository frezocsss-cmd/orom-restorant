import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { galleryItems } from '../data/content'
import useLockBodyScroll from '../hooks/useLockBodyScroll'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Gallery() {
  const [active, setActive] = useState(null)
  const reduce = useReducedMotion()
  const isOpen = active !== null
  useLockBodyScroll(isOpen)

  const close = useCallback(() => setActive(null), [])
  const step = useCallback(
    (direction) => setActive((current) => (current + direction + galleryItems.length) % galleryItems.length),
    [],
  )

  useEffect(() => {
    if (!isOpen) return
    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close, step])

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative overflow-hidden border-y border-cream/6 bg-ink-2/40 py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Galereya"
          title={
            <span id="gallery-title">
              Muhitni <span className="gold-text italic">his qiling</span>
            </span>
          }
          description="Zallar, dasturxon va cho‘g‘da pishayotgan taomlar — bir necha kadrda."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[190px] lg:grid-cols-4">
          {galleryItems.map((item, index) => (
            <Reveal
              key={`${item.src}-${index}`}
              direction="up"
              delay={Math.min(index, 6) * 0.06}
              amount={0.15}
              className={`group relative overflow-hidden rounded-[1.15rem] border border-cream/8 ${item.span} ${
                index === 0 ? 'col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`${item.caption} — rasmni kattalashtirish`}
                className="relative block h-full w-full cursor-zoom-in overflow-hidden"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-110 lg:aspect-auto"
                  style={{ aspectRatio: index === 0 ? '16 / 10' : '4 / 3' }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
                <span className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2">
                  <span className="translate-y-1 text-left text-[0.7rem] font-medium tracking-[0.14em] text-cream/90 uppercase transition-transform duration-500 group-hover:translate-y-0">
                    {item.caption}
                  </span>
                  <span className="grid h-7 w-7 translate-y-2 place-items-center rounded-full border border-gold/40 text-gold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <Expand size={12} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Rasm ko‘rish"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Rasmni yopish"
              className="absolute top-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold sm:top-6 sm:right-6"
            >
              <X size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                step(-1)
              }}
              aria-label="Oldingi rasm"
              className="absolute left-2 z-10 hidden h-11 w-11 place-items-center rounded-full border border-cream/15 bg-ink/60 text-cream/75 transition-colors hover:border-gold hover:text-gold sm:left-6 sm:grid"
            >
              <ChevronLeft size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>

            <motion.figure
              key={active}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-4xl"
            >
              <img
                src={galleryItems[active].src}
                alt={galleryItems[active].alt}
                className="max-h-[68vh] w-full rounded-2xl object-contain sm:max-h-[76vh]"
              />
              <figcaption className="mt-4 flex items-center justify-between text-[0.7rem] tracking-[0.18em] text-cream/50 uppercase">
                <span>{galleryItems[active].caption}</span>
                <span className="text-gold/70">
                  {active + 1} / {galleryItems.length}
                </span>
              </figcaption>

              <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    step(-1)
                  }}
                  aria-label="Oldingi rasm"
                  className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronLeft size={18} strokeWidth={1.6} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    step(1)
                  }}
                  aria-label="Keyingi rasm"
                  className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </motion.figure>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                step(1)
              }}
              aria-label="Keyingi rasm"
              className="absolute right-2 z-10 hidden h-11 w-11 place-items-center rounded-full border border-cream/15 bg-ink/60 text-cream/75 transition-colors hover:border-gold hover:text-gold sm:right-6 sm:grid"
            >
              <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
