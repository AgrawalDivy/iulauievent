import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Floating "Register" action, mobile only, appears after scrolling past the hero.
// Hidden on the registration page itself.
export default function RegisterFab() {
  const [show, setShow] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (pathname === '/register') return null

  return (
    <Link
      to="/register"
      className={`fixed bottom-5 right-5 z-[80] inline-flex items-center gap-2 rounded-sharp bg-gold px-5 py-3.5 text-[13px] font-bold uppercase tracking-[0.06em] text-navy-deep shadow-[0_10px_30px_rgba(14,42,82,0.35)] transition-all duration-300 lg:hidden ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      Register <ArrowRight size={15} />
    </Link>
  )
}
