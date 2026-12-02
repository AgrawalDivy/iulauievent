import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'

const IUL = 'https://www.iul.ac.in'

// Footer link columns (modelled on the Integral University site footer)
const COLUMNS = [
  {
    title: 'Quick Links',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Rankings', href: IUL },
      { label: 'Integral Times', href: IUL },
      { label: 'Events', href: IUL },
      { label: 'Campus Tour', href: IUL },
      { label: 'Careers at IU', href: IUL },
      { label: 'MoU', href: IUL },
    ],
  },
  {
    title: 'Academics',
    links: [
      { label: 'Program Finder', href: IUL },
      { label: '13 Faculties', href: IUL },
      { label: 'Research', href: IUL },
      { label: 'Library', href: IUL },
      { label: 'Online Programs', href: IUL },
      { label: 'Academic Calendar', href: IUL },
    ],
  },
  {
    title: 'Admissions',
    links: [
      { label: 'How to Apply', to: '/register' },
      { label: 'Fee Structure', href: IUL },
      { label: 'Scholarships', href: IUL },
      { label: 'International', href: IUL },
      { label: 'IUET 2026', href: IUL },
      { label: 'Download Brochure', href: IUL },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'ERP Login', href: IUL, lock: true },
      { label: 'Student Portal', href: IUL, lock: true },
      { label: 'Noticeboard', href: IUL },
      { label: 'Email', href: IUL, lock: true },
      { label: 'Results', href: IUL },
      { label: 'Alumni Portal', href: IUL, lock: true },
      { label: 'Hospital', href: IUL },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Contact us', to: '/contact' },
      { label: 'Grievance', href: IUL },
      { label: 'Newsletter', href: IUL },
    ],
  },
]

const SOCIALS = [
  { short: 'FB', label: 'Facebook', href: '#' },
  { short: 'X', label: 'X', href: '#' },
  { short: 'IG', label: 'Instagram', href: '#' },
  { short: 'YT', label: 'YouTube', href: '#' },
  { short: 'in', label: 'LinkedIn', href: '#' },
]

function FooterLink({ item }) {
  const cls = 'inline-flex items-center gap-1.5 text-[14px] text-white/55 transition hover:text-white'
  const inner = (
    <>
      {item.label}
      {item.lock && <Lock size={11} className="text-white/35" />}
    </>
  )
  if (item.to) return <Link to={item.to} className={cls}>{inner}</Link>
  return <a href={item.href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
}

export default function Footer() {
  const now = new Date()

  return (
    <footer className="bg-navy-deep text-white/60">
      <div className="mx-auto max-w-wrap px-8 py-10">
        {/* brand lockup */}
        <div className="flex items-center gap-4">
          <img src="/assets/iul-logo-white.png" alt="Integral University" className="h-20 w-auto max-w-[90vw] object-contain md:h-24" />
        </div>

        {/* link columns */}
        <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-gold">{col.title}</div>
              <ul className="mt-3.5 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}><FooterLink item={l} /></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* divider */}
        <div className="mt-9 border-t border-white/10 pt-7" />

        {/* address · socials */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="font-display text-[18px] font-bold uppercase tracking-[0.02em] text-white">Integral University</div>
            <p className="mt-2 text-[13px] leading-relaxed text-white/55">Dasauli, Kursi Road, Lucknow &mdash; 226026, Uttar Pradesh, India</p>
            <p className="mt-1 text-[13px] text-white/55">
              Phone: <a href="tel:+919335177775" className="text-gold-soft hover:text-gold-bright">+91 9335177775</a>
              <span className="mx-2 text-white/25">|</span>
              Email: <a href="mailto:info@iul.ac.in" className="text-gold-soft hover:text-gold-bright">info@iul.ac.in</a>
            </p>
          </div>

          {/* socials */}
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ short, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.06] text-[12px] font-bold text-white/70 transition hover:bg-gold hover:text-navy-deep"
              >
                {short}
              </a>
            ))}
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-white/40">
          <span>&copy; {now.getFullYear()} Integral University</span>
          <a href={IUL} target="_blank" rel="noreferrer" className="transition hover:text-white/70">Privacy</a>
          <a href={IUL} target="_blank" rel="noreferrer" className="transition hover:text-white/70">Terms</a>
          <a href={IUL} target="_blank" rel="noreferrer" className="transition hover:text-white/70">Accessibility</a>
          <a href={IUL} target="_blank" rel="noreferrer" className="transition hover:text-white/70">Sitemap</a>
        </div>
      </div>
    </footer>
  )
}
