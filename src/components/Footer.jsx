import { Clock, MapPin, Phone, Send } from 'lucide-react'
import { navLinks, site } from '../data/site'
import Logo from './ui/Logo'

/* lucide-react brend ikonkalarini olib tashlagan, shuning uchun oddiy SVG. */
function InstagramIcon({ size = 15 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ size = 15 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3H9v9h3v-9h3l.5-3H12V6.5a1 1 0 0 1 1-1h2z" />
    </svg>
  )
}

const socials = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon, href: site.contact.instagram },
  { key: 'telegram', label: 'Telegram', Icon: Send, href: site.contact.telegram },
  { key: 'facebook', label: 'Facebook', Icon: FacebookIcon, href: site.contact.facebook },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/8 bg-ink pt-16 pb-8">
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[280px] w-[600px] -translate-x-1/2 rounded-full bg-gold/6 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[0.82rem] leading-relaxed text-cream/40">
              Mazali taomlar, iliq muhit va unutilmas kayfiyat bir joyda. Milliy oshxonaning
              eng yaxshi ta’mlari.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ key, label, Icon, href }) =>
                href ? (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-cream/12 text-cream/60 transition-colors hover:border-gold/60 hover:text-gold"
                  >
                    <Icon size={15} />
                  </a>
                ) : (
                  <span
                    key={key}
                    aria-label={`${label} — hozircha kiritilmagan`}
                    title="Ijtimoiy tarmoq havolasi kiritilmagan"
                    className="grid h-9 w-9 cursor-not-allowed place-items-center rounded-full border border-cream/8 text-cream/20"
                  >
                    <Icon size={15} />
                  </span>
                ),
              )}
            </div>
          </div>

          <nav aria-label="Footer navigatsiyasi">
            <h3 className="text-[0.6rem] font-medium tracking-[0.3em] text-gold uppercase">
              Navigatsiya
            </h3>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="group inline-flex items-center gap-2 text-[0.85rem] text-cream/50 transition-colors hover:text-gold"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-4" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[0.6rem] font-medium tracking-[0.3em] text-gold uppercase">Manzil</h3>
            <ul className="mt-5 space-y-3 text-[0.85rem] text-cream/50">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} strokeWidth={1.6} className="mt-1 shrink-0 text-gold/70" aria-hidden="true" />
                <span>{site.contact.address ?? site.demoAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={15} strokeWidth={1.6} className="mt-1 shrink-0 text-gold/70" aria-hidden="true" />
                <span className="text-cream/30">
                  {site.contact.phone ?? 'Telefon kiritilmagan'}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[0.6rem] font-medium tracking-[0.3em] text-gold uppercase">Ish vaqti</h3>
            <div className="mt-5 flex items-start gap-2.5 text-[0.85rem] text-cream/50">
              <Clock size={15} strokeWidth={1.6} className="mt-1 shrink-0 text-gold/70" aria-hidden="true" />
              <span>
                {site.hours.days}
                <br />
                <span className="text-cream/80">
                  {site.hours.open} — {site.hours.close}
                </span>
                {site.isHoursDemo ? (
                  <span className="mt-2 block text-[0.62rem] text-cream/30">Demo ma’lumot</span>
                ) : null}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/8 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[0.7rem] text-cream/30">
            © {new Date().getFullYear()} Orom Restoran. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-[0.7rem] text-cream/25">
            Demo sayt · bron va aloqa ma’lumotlari hali ulanmagan
          </p>
        </div>
      </div>
    </footer>
  )
}
