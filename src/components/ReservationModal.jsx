import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, CheckCircle2, Clock, Loader2, User, Users, X } from 'lucide-react'
import { site } from '../data/site'
import useLockBodyScroll from '../hooks/useLockBodyScroll'
import Button from './ui/Button'

const emptyForm = { name: '', phone: '', guests: '2', date: '', time: '19:00' }

const todayISO = () => {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  return new Date(now.getTime() - offset * 60000).toISOString().slice(0, 10)
}

const timeOptions = Array.from({ length: 27 }, (_, index) => {
  const minutes = 9 * 60 + index * 30
  const h = String(Math.floor(minutes / 60)).padStart(2, '0')
  const m = String(minutes % 60).padStart(2, '0')
  return `${h}:${m}`
}).filter((time) => time >= site.hours.open && time <= '22:30')

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Ismingizni kiriting (kamida 2 harf).'

  const digits = form.phone.replace(/\D/g, '')
  if (!digits) errors.phone = 'Telefon raqamini kiriting.'
  else if (digits.length < 9) errors.phone = 'Raqam juda qisqa. Masalan: +998 90 123 45 67.'

  const guests = Number(form.guests)
  if (!guests || guests < 1 || guests > 20) errors.guests = 'Mehmonlar soni 1–20 oralig‘ida bo‘lishi kerak.'

  if (!form.date) errors.date = 'Sanani tanlang.'
  else if (form.date < todayISO()) errors.date = 'O‘tgan sanani tanlab bo‘lmaydi.'

  if (!form.time) errors.time = 'Vaqtni tanlang.'

  return errors
}

function Field({ label, htmlFor, error, icon: Icon, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 flex items-center gap-2 text-[0.58rem] font-medium tracking-[0.24em] text-cream/45 uppercase"
      >
        {Icon ? <Icon size={12} strokeWidth={1.7} className="text-gold/70" aria-hidden="true" /> : null}
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-[0.7rem] text-red-300/90">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const inputClass = (invalid) =>
  `w-full rounded-xl border bg-ink px-4 py-3 text-base text-cream placeholder:text-cream/25 transition-colors focus:border-gold/70 focus:outline-none sm:text-[0.9rem] [color-scheme:dark] ${
    invalid ? 'border-red-400/60' : 'border-cream/12 hover:border-cream/25'
  }`

export default function ReservationModal({ open, onClose }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const reduce = useReducedMotion()
  const panelRef = useRef(null)
  const nameRef = useRef(null)

  const min = useMemo(todayISO, [open])
  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    const timer = setTimeout(() => nameRef.current?.focus(), 240)
    document.body.dataset.modal = 'open'
    return () => {
      clearTimeout(timer)
      delete document.body.dataset.modal
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const reset = () => {
    setForm(emptyForm)
    setErrors({})
    setStatus('idle')
  }

  const handleClose = () => {
    onClose()
    setTimeout(reset, 300)
  }

  const update = (key) => (event) => {
    const value = event.target.value
    setForm((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      panelRef.current?.querySelector(`#field-${first}`)?.focus()
      return
    }
    setStatus('sending')
    // Backend hali ulanmagan: demo holat.
    setTimeout(() => setStatus('sent'), 1200)
  }

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[110] overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
            aria-hidden="true"
          />

          <div className="relative flex min-h-full items-center justify-center p-4 sm:p-6">
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="reservation-title"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.97 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg overflow-hidden rounded-[1.5rem] border border-cream/12 bg-ink-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]"
            >
              <div
                className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-gold/10 blur-[70px]"
                aria-hidden="true"
              />

              <div className="relative max-h-[calc(100svh-2rem)] overflow-y-auto p-5 sm:p-8">
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Oynani yopish"
                  className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full border border-cream/12 text-cream/60 transition-colors hover:border-gold/60 hover:text-gold"
                >
                  <X size={16} strokeWidth={1.7} aria-hidden="true" />
                </button>

                {status === 'sent' ? (
                  <div className="py-4 text-center">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                      <CheckCircle2 size={26} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <h2 id="reservation-title" className="mt-5 font-display text-2xl">
                      So‘rov tayyor
                    </h2>
                    <p className="mt-3 text-[0.85rem] leading-relaxed text-cream/55">
                      {form.name}, rahmat! Demo rejim: bron hali serverga yuborilmaydi.
                      Quyidagi ma’lumotlar faqat tekshirish uchun ko‘rsatilgan.
                    </p>

                    <dl className="mt-6 space-y-2 rounded-xl border border-cream/10 bg-ink/50 p-4 text-left text-[0.82rem]">
                      {[
                        ['Ism', form.name],
                        ['Telefon', form.phone],
                        ['Mehmonlar', `${form.guests} kishi`],
                        ['Sana', form.date],
                        ['Vaqt', form.time],
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between gap-3">
                          <dt className="text-cream/35">{label}</dt>
                          <dd className="text-cream/80">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <p className="mt-4 text-[0.7rem] leading-relaxed text-gold/60">
                      Haqiqiy yuborish uchun backend yoki Telegram bot ulanadi.
                    </p>

                    <Button onClick={handleClose} className="mt-6 w-full">
                      Yopish
                    </Button>
                  </div>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-2 text-[0.55rem] font-medium tracking-[0.32em] text-gold uppercase">
                      <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
                      Bron qilish
                    </span>
                    <h2 id="reservation-title" className="mt-3 font-display text-[1.7rem] leading-tight">
                      Stolni band qiling
                    </h2>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-cream/45">
                      Ma’lumotlaringizni qoldiring. Xodimlarimiz tasdiqlash uchun bog‘lanadi.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4" aria-describedby="booking-demo-note">
                      <Field label="Ismingiz" htmlFor="field-name" error={errors.name} icon={User}>
                        <input
                          ref={nameRef}
                          id="field-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Masalan: Aziz Karimov"
                          value={form.name}
                          onChange={update('name')}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'field-name-error' : undefined}
                          className={inputClass(errors.name)}
                        />
                      </Field>

                      <Field label="Telefon" htmlFor="field-phone" error={errors.phone} icon={Clock}>
                        <input
                          id="field-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+998 90 123 45 67"
                          value={form.phone}
                          onChange={update('phone')}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'field-phone-error' : undefined}
                          className={inputClass(errors.phone)}
                        />
                      </Field>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <Field label="Mehmonlar" htmlFor="field-guests" error={errors.guests} icon={Users}>
                          <select
                            id="field-guests"
                            name="guests"
                            value={form.guests}
                            onChange={update('guests')}
                            aria-invalid={Boolean(errors.guests)}
                            aria-describedby={errors.guests ? 'field-guests-error' : undefined}
                            className={inputClass(errors.guests)}
                          >
                            {Array.from({ length: 10 }, (_, index) => index + 1).map((count) => (
                              <option key={count} value={String(count)}>
                                {count} kishi
                              </option>
                            ))}
                          </select>
                        </Field>

                        <Field label="Sana" htmlFor="field-date" error={errors.date} icon={CalendarDays}>
                          <input
                            id="field-date"
                            name="date"
                            type="date"
                            min={min}
                            value={form.date}
                            onChange={update('date')}
                            aria-invalid={Boolean(errors.date)}
                            aria-describedby={errors.date ? 'field-date-error' : undefined}
                            className={inputClass(errors.date)}
                          />
                        </Field>

                        <Field label="Vaqt" htmlFor="field-time" error={errors.time} icon={Clock}>
                          <select
                            id="field-time"
                            name="time"
                            value={form.time}
                            onChange={update('time')}
                            aria-invalid={Boolean(errors.time)}
                            aria-describedby={errors.time ? 'field-time-error' : undefined}
                            className={inputClass(errors.time)}
                          >
                            {timeOptions.map((time) => (
                              <option key={time} value={time}>
                                {time}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>

                      <div
                        id="booking-demo-note"
                        className="rounded-xl border border-gold/20 bg-gold/5 px-4 py-3 text-[0.7rem] leading-relaxed text-gold/80"
                      >
                        Demo rejim: bron hozircha serverga yuborilmaydi. Tasdiqlash uchun
                        restoran telefon raqami kerak.
                      </div>

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={status === 'sending'}
                        aria-busy={status === 'sending'}
                        icon={
                          status === 'sending' ? (
                            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                          ) : undefined
                        }
                      >
                        {status === 'sending' ? 'Yuborilmoqda…' : 'So‘rov yuborish'}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
