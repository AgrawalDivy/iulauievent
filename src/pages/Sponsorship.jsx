import { Helmet } from 'react-helmet-async'
import { Check, ArrowRight, Mail } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { EVENT, PAGES, SPONSORSHIP, CONTACT_EMAILS } from '../lib/eventData.js'

export default function Sponsorship() {
  return (
    <>
      <Helmet><title>Sponsorship · {EVENT.fullName}</title></Helmet>
      <PageHeader {...PAGES.sponsorship} intro={SPONSORSHIP.intro} />

      <section className="py-14 md:py-28">
        <div className="wrap">
          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {SPONSORSHIP.tiers.map((t, i) => (
              <Reveal key={i} delay={i * 90}>
                <div
                  className={`flex h-full flex-col rounded-xl border p-8 ${
                    t.featured ? 'border-gold bg-navy text-white shadow-[0_26px_60px_rgba(14,42,82,0.2)]' : 'border-[var(--hair)] bg-card'
                  }`}
                >
                  <div className={`label ${t.featured ? 'text-gold-soft' : 'text-gold'}`}>{t.featured ? 'Most Visible' : 'Partner'}</div>
                  <h3 className={`mt-3 font-serif text-[28px] ${t.featured ? 'text-white' : 'text-navy'}`}>{t.name}</h3>
                  <div className={`mt-2 font-serif text-[clamp(30px,4vw,44px)] ${t.featured ? 'text-gold-bright' : 'text-navy'}`}>{t.amount}</div>
                  <ul className="mt-6 space-y-3">
                    {t.perks.map((p, j) => (
                      <li key={j} className={`flex gap-2.5 text-[14px] ${t.featured ? 'text-white/85' : 'text-ink'}`}>
                        <Check size={17} className={`mt-0.5 flex-shrink-0 ${t.featured ? 'text-gold-soft' : 'text-gold'}`} />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`mailto:${CONTACT_EMAILS.registrar}?subject=Sponsorship%20-%20${encodeURIComponent(t.name)}`}
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-sharp px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.08em] transition ${
                      t.featured ? 'bg-gold text-navy-deep hover:bg-gold-soft' : 'bg-navy text-white hover:bg-navy-deep'
                    }`}
                  >
                    Enquire <ArrowRight size={14} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-center text-[13px] text-muted">{SPONSORSHIP.note}</p>

          <Reveal className="mx-auto mt-16 max-w-2xl rounded-xl border border-[var(--hair)] bg-card p-10 text-center">
            <div className="label text-gold">Custom Partnership</div>
            <h2 className="mt-3 font-serif text-[clamp(26px,4vw,40px)] text-navy">Let&rsquo;s tailor something.</h2>
            <p className="mt-3 text-[15px] text-muted">For bespoke sponsorship or exhibition opportunities, write to the organising committee.</p>
            <a href={`mailto:${CONTACT_EMAILS.registrar}`} className="btn-gold mt-6"><Mail size={16} /> {CONTACT_EMAILS.registrar}</a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
