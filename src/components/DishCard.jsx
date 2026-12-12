import { motion } from 'framer-motion'
import { priceFormat } from '../data/site'

export default function DishCard({ dish, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[1.35rem] border border-cream/10 bg-ink-2 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_30px_60px_-35px_rgba(214,173,96,0.55)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={dish.image}
          alt={dish.alt ?? dish.name}
          loading="lazy"
          decoding="async"
          width={900}
          height={675}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
        {dish.tag ? (
          <span className="absolute top-3.5 left-3.5 rounded-full border border-gold/40 bg-ink/70 px-3 py-1 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-gold backdrop-blur-md">
            {dish.tag}
          </span>
        ) : null}
        <span className="absolute right-3.5 bottom-3.5 translate-y-1 rounded-full bg-gold/95 px-3 py-1.5 text-[0.72rem] font-semibold tracking-wide text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {priceFormat(dish.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-[1.2rem] leading-snug text-cream transition-colors duration-300 group-hover:text-gold-soft">
          {dish.name}
        </h3>
        <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-cream/45">{dish.description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-cream/8 pt-4">
          <span className="text-[0.6rem] uppercase tracking-[0.22em] text-cream/30">Narx</span>
          <span className="font-display text-lg text-gold">{priceFormat(dish.price)}</span>
        </div>
      </div>
    </motion.article>
  )
}
