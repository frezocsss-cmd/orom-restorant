import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CupSoda, Flame, LayoutGrid, Leaf, UtensilsCrossed, Wheat } from 'lucide-react'
import { categories, dishes } from '../data/content'
import DishCard from './DishCard'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const icons = { LayoutGrid, Flame, UtensilsCrossed, Leaf, Wheat, CupSoda }

export default function Menu() {
  const [active, setActive] = useState('all')

  const filtered = useMemo(
    () => (active === 'all' ? dishes : dishes.filter((dish) => dish.category === active)),
    [active],
  )

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gold/6 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Menyu"
          title={
            <span id="menu-title">
              Har bir taom — <span className="gold-text italic">o‘z hikoyasi</span> bilan
            </span>
          }
          description="Cho‘g‘da pishirilgan shashliklar, tandirdan chiqqan issiq non va o‘zbek oshxonasining eng sevimli taomlari."
        />

        <Reveal direction="up" delay={0.1} className="mt-12">
          <div
            role="tablist"
            aria-label="Taom kategoriyalari"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
          >
            {categories.map((category) => {
              const Icon = icons[category.icon] ?? LayoutGrid
              const isActive = active === category.id

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(category.id)}
                  className={`relative inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[0.7rem] font-medium tracking-[0.12em] whitespace-nowrap uppercase transition-colors duration-300 ${
                    isActive
                      ? 'border-gold text-ink'
                      : 'border-cream/12 text-cream/55 hover:border-gold/40 hover:text-cream'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="menu-pill"
                      className="absolute inset-0 rounded-full bg-gold"
                      transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
                    {category.label}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((dish, index) => (
              <DishCard key={dish.id} dish={dish} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal direction="up" className="mt-10">
          <p className="mx-auto max-w-xl text-center text-[0.72rem] leading-relaxed text-cream/30">
            Narxlar demo maqsadida ko‘rsatilgan. Yakuniy narx va menyu restoran tomonidan
            tasdiqlanadi.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
