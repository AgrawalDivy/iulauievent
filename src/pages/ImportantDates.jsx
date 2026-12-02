import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { EVENT, PAGES, DATES } from '../lib/eventData.js'

export default function ImportantDates() {
  return (
    <>
      <Helmet><title>Important Dates · {EVENT.fullName}</title></Helmet>
      <PageHeader {...PAGES.dates} intro="Key milestones for the AIU North Zone Vice Chancellor's Meet 2026-27." />

      <section className="py-14 md:py-28">
        <div className="wrap max-w-4xl">
          <Reveal className="overflow-hidden rounded-lg border border-[var(--hair)] bg-card">
            {DATES.map((d, i) => (
              <div
                key={i}
                className={`flex items-center justify-between gap-4 border-b border-[var(--hair)] px-7 py-6 last:border-b-0 transition ${
                  !d.indicative ? 'bg-navy text-white' : 'hover:bg-paper'
                }`}
              >
                <div className="flex items-center gap-5">
                  <span className={`font-serif text-[22px] ${d.indicative ? 'text-gold' : 'text-gold-soft'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <div className={`font-serif text-[20px] ${d.indicative ? 'text-navy' : 'text-white'}`}>{d.event}</div>
                    {!d.indicative && <div className="text-[12px] uppercase tracking-[0.12em] text-gold-soft">Confirmed</div>}
                  </div>
                </div>
                <span className={`whitespace-nowrap text-[16px] font-medium ${d.indicative ? 'text-muted' : 'text-gold-soft'}`}>{d.date}</span>
              </div>
            ))}
          </Reveal>
          <p className="mt-5 text-center text-[13px] text-muted">Dates other than the Meet itself are indicative and will be confirmed by the organising committee.</p>

          <Reveal className="mt-12 text-center">
            <Link to="/register" className="btn-primary">Register to Attend <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
