import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { ReactLenis, useLenis } from '@studio-freight/react-lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import Preloader from './components/Preloader.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import RegisterFab from './components/RegisterFab.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'
import About from './pages/About.jsx'
import Committee from './pages/Committee.jsx'
import ImportantDates from './pages/ImportantDates.jsx'
import Sponsorship from './pages/Sponsorship.jsx'
import HowToReach from './pages/HowToReach.jsx'
import Contact from './pages/Contact.jsx'

gsap.registerPlugin(ScrollTrigger)

function LenisGsapBridge() {
  // keep ScrollTrigger in sync with Lenis' smooth scroll
  useLenis((lenis) => {
    ScrollTrigger.update()
  })
  return null
}

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        if (lenis) lenis.scrollTo(el, { offset: -70 })
        else el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash, lenis])
  return null
}

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      <Preloader />
      <ScrollProgress />
      <LenisGsapBridge />
      <ScrollToHash />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/committee" element={<Committee />} />
          <Route path="/important-dates" element={<ImportantDates />} />
          <Route path="/sponsorship" element={<Sponsorship />} />
          <Route path="/how-to-reach" element={<HowToReach />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
      <RegisterFab />
    </ReactLenis>
  )
}
