/**
 * Sayt bo'yicha umumiy ma'lumotlar.
 *
 * DIQQAT: telefon, Telegram, manzil va xarita havolasi hozircha kiritilmagan.
 * Restoran egasi haqiqiy ma'lumot berganidan keyin shu yerdagi "null" qiymatlarni
 * to'ldiring — havolalar avtomatik faollashadi.
 */
export const site = {
  brand: 'Orom',
  brandFull: 'Orom Restoran',
  tagline: 'Milliy oshxona · Premium muhit',
  // Demo ish vaqti (tasdiqlanmagan).
  hours: { open: '09:00', close: '23:00', days: 'Har kuni' },
  isHoursDemo: true,
  contact: {
    phone: null, // masalan: '+998 90 123 45 67'
    telegram: null, // masalan: 'https://t.me/oromrestoran'
    instagram: null,
    facebook: null,
    mapsUrl: null, // Google Maps havolasi
    embedUrl: null, // Google Maps embed (iframe) havolasi
    address: null, // masalan: "Toshkent sh., Amir Temur ko'chasi 12"
  },
  demoAddress: "Toshkent sh., markaziy ko'cha (aniq manzil kutilmoqda)",
}

export const navLinks = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'menu', label: 'Menyu' },
  { id: 'about', label: 'Biz haqimizda' },
  { id: 'reviews', label: 'Fikrlar' },
  { id: 'location', label: 'Manzil' },
]

export const priceFormat = (value) =>
  `${new Intl.NumberFormat('ru-RU').format(value).replace(/\u00a0/g, ' ')} so'm`
