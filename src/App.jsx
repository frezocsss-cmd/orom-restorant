import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import About from './components/About'
import BackToTop from './components/BackToTop'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import Location from './components/Location'
import Menu from './components/Menu'
import Preloader from './components/Preloader'
import ReservationModal from './components/ReservationModal'
import Reviews from './components/Reviews'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [bookingOpen, setBookingOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1250)
    return () => clearTimeout(timer)
  }, [])

  const openBooking = () => setBookingOpen(true)

  return (
    <div className="relative min-h-screen bg-ink">
      <a
        href="#menu"
        className="sr-only rounded-full bg-gold px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[130]"
      >
        Menyuga o‘tish
      </a>

      <AnimatePresence>{loading ? <Preloader key="preloader" /> : null}</AnimatePresence>

      <ScrollProgress />
      <Header onBook={openBooking} />

      <main>
        <Hero onBook={openBooking} />
        <Menu />
        <About />
        <Reviews />
        <Gallery />
        <Location onBook={openBooking} />
      </main>

      <Footer />
      <BackToTop />
      <ReservationModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  )
}
