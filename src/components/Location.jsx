import { Clock, MapPin, Navigation, Phone, Send } from 'lucide-react'
import { site } from '../data/site'
import Button from './ui/Button'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const { contact, hours, isHoursDemo } = site

function ContactRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-4 border-b border-cream/8 py-4 last:border-0">
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/25 text-gold">
        <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[0.58rem] font-medium tracking-[0.28em] text-cream/35 uppercase">{label}</p>
        <div className="mt-1 text-[0.9rem] leading-relaxed text-cream/80">{children}</div>
      </div>
    </div>
  )
}

function PendingLink({ icon: Icon, label }) {
  return (
    <span className="inline-flex cursor-not-allowed items-center gap-2 text-cream/30" title="Ma’lumot kiritilmagan">
      <Icon size={14} strokeWidth={1.6} aria-hidden="true" />
      {label}
      <span className="rounded-full border border-cream/10 px-2 py-0.5 text-[0.5rem] tracking-[0.16em] uppercase">
        tez orada
      </span>
    </span>
  )
}

export default function Location({ onBook }) {
  return (
    <section id="location" aria-labelledby="location-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Manzil"
          title={
            <span id="location-title">
              Bizni <span className="gold-text italic">toping</span>
            </span>
          }
          description="Manzil va aloqa ma’lumotlari restoran tomonidan tasdiqlangach faollashadi."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal direction="right">
            <div className="h-full rounded-[1.5rem] border border-cream/10 bg-ink-2/60 p-6 sm:p-8">
              <ContactRow icon={MapPin} label="Manzil">
                <p>{contact.address ?? site.demoAddress}</p>
                {!contact.address ? (
                  <p className="mt-1 text-[0.68rem] text-gold/60">Demo manzil — tasdiqlanishi kerak</p>
                ) : null}
              </ContactRow>

              <ContactRow icon={Clock} label="Ish vaqti">
                <p>
                  {hours.days}: {hours.open} — {hours.close}
                </p>
                {isHoursDemo ? (
                  <p className="mt-1 text-[0.68rem] text-gold/60">Demo ish vaqti</p>
                ) : null}
              </ContactRow>

              <ContactRow icon={Phone} label="Telefon">
                {contact.phone ? (
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className="transition-colors hover:text-gold"
                  >
                    {contact.phone}
                  </a>
                ) : (
                  <PendingLink icon={Phone} label="Telefon kiritilmagan" />
                )}
              </ContactRow>

              <ContactRow icon={Send} label="Telegram">
                {contact.telegram ? (
                  <a
                    href={contact.telegram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition-colors hover:text-gold"
                  >
                    Telegram orqali yozish
                  </a>
                ) : (
                  <PendingLink icon={Send} label="Telegram kiritilmagan" />
                )}
              </ContactRow>

              <div className="mt-6 flex flex-wrap gap-3">
                {contact.mapsUrl ? (
                  <Button
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    size="md"
                    icon={<Navigation size={15} strokeWidth={1.7} aria-hidden="true" />}
                  >
                    Yo‘nalish olish
                  </Button>
                ) : (
                  <Button
                    size="md"
                    disabled
                    aria-disabled="true"
                    title="Xarita havolasi kiritilmagan"
                    icon={<Navigation size={15} strokeWidth={1.7} aria-hidden="true" />}
                  >
                    Yo‘nalish olish
                  </Button>
                )}

                <Button variant="outline" size="md" onClick={onBook}>
                  Stolni bron qilish
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[1.5rem] border border-cream/10 bg-ink-2">
              {contact.embedUrl ? (
                <iframe
                  title="Orom Restoran xaritada"
                  src={contact.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[22rem] w-full border-0 grayscale-[35%] contrast-[1.05]"
                  allowFullScreen
                />
              ) : (
                <div className="relative flex h-full min-h-[22rem] flex-col items-center justify-center p-8 text-center">
                  <div
                    className="absolute inset-0 opacity-[0.28]"
                    aria-hidden="true"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(246,242,233,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(246,242,233,0.09) 1px, transparent 1px)',
                      backgroundSize: '42px 42px',
                    }}
                  />
                  <div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(214,173,96,0.16),transparent_58%)]"
                    aria-hidden="true"
                  />
                  <span className="relative grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-ink/60 text-gold">
                    <MapPin size={24} strokeWidth={1.4} aria-hidden="true" />
                    <span className="absolute inset-0 animate-ping rounded-full border border-gold/20" aria-hidden="true" />
                  </span>
                  <p className="relative mt-6 font-display text-xl text-cream">Xarita joyi</p>
                  <p className="relative mt-2 max-w-xs text-[0.78rem] leading-relaxed text-cream/40">
                    Aniq manzil kiritilgandan so‘ng Google Maps xaritasi shu yerda ochiladi va
                    yo‘nalish tugmasi faollashadi.
                  </p>
                  <p className="relative mt-5 rounded-full border border-gold/25 px-3 py-1 text-[0.55rem] tracking-[0.2em] text-gold/80 uppercase">
                    Demo holat
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
