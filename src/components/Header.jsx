import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, Clock, Menu as MenuIcon, X } from 'lucide-react'
import { navLinks, site } from '../data/site'
import useActiveSection from '../hooks/useActiveSection'
import useLockBodyScroll from '../hooks/useLockBodyScroll'
import Button from './ui/Button'
import Logo from './ui/Logo'

const sectionIds = navLinks.map((link) => link.id)

export default function Header({ onBook }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const reduce = useReducedMotion()
  useLockBodyScroll(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled
            ? 'border-b border-cream/10 bg-ink/75 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 lg:px-12 ${
            scrolled ? 'h-16 lg:h-[4.5rem]' : 'h-[4.5rem] lg:h-24'
          }`}
        >
          <Logo />

          <nav aria-label="Asosiy navigatsiya" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative px-3.5 py-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive ? 'text-gold' : 'text-cream/60 hover:text-cream'
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-gold"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  ) : null}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex">
              <Button
                onClick={onBook}
                size="sm"
                icon={<CalendarDays size={15} strokeWidth={1.6} aria-hidden="true" />}
              >
                Bron qilish
              </Button>
            </span>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Navigatsiya menyusini ochish"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/85 transition-colors hover:border-gold/60 hover:text-gold lg:hidden"
            >
              <MenuIcon size={19} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <div className="lg:hidden">
            <motion.div
              key="scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.div
              key="panel"
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Sayt navigatsiyasi"
              initial={reduce ? { opacity: 0 } : { x: '100%' }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 34 }}
              className="fixed inset-y-0 right-0 z-[61] flex w-[88%] max-w-sm flex-col overflow-y-auto border-l border-cream/10 bg-ink-2/95 px-6 pt-6 pb-8 backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between">
                <Logo onClick={closeMenu} />
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Menyuni yopish"
                  className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-gold/60 hover:text-gold"
                >
                  <X size={18} strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobil navigatsiya" className="mt-10 flex-1">
                <ul className="space-y-1">
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={link.id}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + index * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={closeMenu}
                        className={`flex items-baseline gap-3 border-b border-cream/5 py-3.5 font-display text-2xl transition-colors ${
                          active === link.id ? 'text-gold' : 'text-cream/80 hover:text-gold'
                        }`}
                      >
                        <span className="font-sans text-[0.6rem] tracking-[0.2em] text-gold/50">
                          0{index + 1}
                        </span>
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-2.5 text-[0.75rem] tracking-wide text-cream/55">
                  <Clock size={14} strokeWidth={1.6} className="text-gold" aria-hidden="true" />
                  <span>
                    {site.hours.days}: {site.hours.open} — {site.hours.close}
                  </span>
                </div>
                <Button
                  onClick={() => {
                    closeMenu()
                    onBook()
                  }}
                  className="w-full"
                  icon={<CalendarDays size={15} strokeWidth={1.6} aria-hidden="true" />}
                >
                  Bron qilish
                </Button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
