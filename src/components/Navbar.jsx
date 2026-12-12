import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react'
import { EVENT } from '../lib/eventData.js'

// menu structure modelled on the reference conference nav (dropdowns + flat links)
const MENU = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    children: [
      { label: 'About the Meet', to: '/about' },
      { label: 'Programme', to: '/about#programme' },
      { label: 'Important Dates', to: '/important-dates' },
    ],
  },
  {
    label: 'Committee',
    children: [
      { label: 'Patrons & Leadership', to: '/committee' },
      { label: 'Relevant Officers', to: '/committee' },
      { label: 'Sub-Committees', to: '/committee' },
    ],
  },
  { label: 'Sponsorship', to: '/sponsorship' },
  { label: 'How to Reach', to: '/how-to-reach' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[60] bg-ink transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_6px_24px_rgba(0,0,0,0.3)]' : ''
      } border-b border-white/10`}
    >
      <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-3 px-5 py-2.5 md:px-8 lg:gap-4 xl:gap-6">
        {/* left logo */}
        <Link to="/#top" className="flex flex-shrink-0 items-center">
          <img src="/assets/iul-logo-white.png" alt="Integral University" className="h-9 w-auto md:h-10 xl:h-12" />
        </Link>

        {/* desktop nav links + register CTA */}
        <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {MENU.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <button className="flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[13px] font-medium text-white/85 transition group-hover:text-gold xl:px-3.5 xl:text-[14px]">
                  {item.label}
                  <ChevronDown size={14} className="text-white/60 transition group-hover:rotate-180 group-hover:text-gold" />
                </button>
                {/* dropdown */}
                <div className="invisible absolute left-0 top-full min-w-[220px] translate-y-1 rounded-sharp border border-[var(--hair)] bg-white py-2 opacity-0 shadow-[0_18px_40px_rgba(14,42,82,0.14)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((c) => (
                    <Link
                      key={c.label}
                      to={c.to}
                      className="block px-5 py-2.5 text-[14px] text-ink transition hover:bg-paper hover:text-navy"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="relative whitespace-nowrap px-2.5 py-2 text-[13px] font-medium text-white/85 transition after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:text-gold hover:after:scale-x-100 xl:px-3.5 xl:text-[14px] xl:after:inset-x-3.5"
              >
                {item.label}
              </Link>
            )
          )}
          <Link
            to="/register"
            className="ml-2 inline-flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-sharp bg-[#e6b42c] px-4 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-navy-deep transition hover:-translate-y-px hover:bg-[#f0c140] xl:ml-3 xl:px-5 xl:text-[12px]"
          >
            Register Pass <ArrowRight size={14} />
          </Link>
        </div>

        {/* right logo + mobile toggle */}
        <div className="flex flex-shrink-0 items-center gap-3">
          <Link to="/#top" className="flex flex-shrink-0 items-center gap-3">
            <img src="/assets/aiu-logo-white.png" alt="Association of Indian Universities" className="h-9 w-auto object-contain md:h-10 xl:h-11" />
            <span className="hidden leading-tight md:block">
              <span className="block whitespace-nowrap text-[11.5px] font-bold tracking-[0.03em] text-white xl:text-[12px]">AIU NORTH ZONE</span>
              <span className="block whitespace-nowrap text-[9.5px] uppercase tracking-[0.14em] text-white/55 xl:text-[10px]">VC Meet 2026&ndash;27</span>
            </span>
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded text-white lg:hidden"
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* mobile sheet */}
      {open && (
        <div className="border-t border-white/10 bg-ink px-5 py-3 lg:hidden">
          <div className="flex flex-col">
            {MENU.map((item) =>
              item.children ? (
                <div key={item.label} className="border-b border-white/10 py-1">
                  <div className="py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-gold">{item.label}</div>
                  {item.children.map((c) => (
                    <Link key={c.label} to={c.to} className="block py-2 pl-3 text-[15px] text-white/85">
                      {c.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={item.label} to={item.to} className="border-b border-white/10 py-3 text-[15px] text-white/85">
                  {item.label}
                </Link>
              )
            )}
            <Link
              to="/register"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-sharp bg-[#e6b42c] px-5 py-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-navy-deep"
            >
              Register Pass <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
