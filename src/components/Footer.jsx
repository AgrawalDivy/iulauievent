import { Link } from 'react-router-dom'
import { EVENT, NAV, CONTACT_EMAILS } from '../lib/eventData.js'

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70">
      {/* co-host lockup */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-wrap flex-wrap items-center justify-center gap-5 px-8 py-8 text-center">
          <img src="/assets/iul-logo.jpg" alt="Integral University" className="h-12 w-auto rounded bg-white p-1.5" />
          <span className="text-[13px] tracking-[0.02em]">
            Hosted by <b className="font-semibold text-white">{EVENT.host}</b> &nbsp;&middot;&nbsp; Convened by the{' '}
            <b className="font-semibold text-white">{EVENT.convenedBy}</b>
          </span>
          <img src="/assets/aiu-logo.png" alt="Association of Indian Universities" className="h-12 w-auto rounded bg-white p-1.5" />
        </div>
      </div>

      <div className="mx-auto grid max-w-wrap gap-10 px-8 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-serif text-[22px] text-white">{EVENT.fullName}</div>
          <p className="mt-3 max-w-sm text-[14px] leading-relaxed">{EVENT.tagline}</p>
          <p className="mt-4 text-[13px] text-gold-soft">{EVENT.dates} &middot; {EVENT.city}</p>
        </div>

        <div>
          <div className="label text-gold">Explore</div>
          <ul className="mt-4 space-y-2 text-[14px]">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition hover:text-white">{n.label}</Link>
              </li>
            ))}
            <li><Link to="/register" className="transition hover:text-white">Registration</Link></li>
          </ul>
        </div>

        <div>
          <div className="label text-gold">Contact</div>
          <ul className="mt-4 space-y-2 text-[14px]">
            <li><a href={`mailto:${CONTACT_EMAILS.general}`} className="transition hover:text-white">{CONTACT_EMAILS.general}</a></li>
            <li><a href={`mailto:${CONTACT_EMAILS.registrar}`} className="transition hover:text-white">{CONTACT_EMAILS.registrar}</a></li>
            <li><a href={`mailto:${CONTACT_EMAILS.aiu}`} className="transition hover:text-white">{CONTACT_EMAILS.aiu}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-wrap flex-col items-center justify-between gap-2 px-8 py-6 text-[12px] text-white/50 md:flex-row">
          <span>&copy; {new Date().getFullYear()} Integral University, Lucknow. All rights reserved.</span>
          <span className="uppercase tracking-[0.14em]">{EVENT.series} VC Meet 2026&ndash;27</span>
        </div>
      </div>
    </footer>
  )
}
