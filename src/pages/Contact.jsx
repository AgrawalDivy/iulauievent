import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { EVENT, PAGES, COMMITTEE, VENUE, MAP_EMBED } from '../lib/eventData.js'

const initials = (name) =>
  name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.|Er\.)\s*/i, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

export default function Contact() {
  return (
    <>
      <Helmet><title>Contact · {EVENT.fullName}</title></Helmet>
      <PageHeader {...PAGES.contact} intro="For any assistance regarding the Meet, reach out to the relevant officers below." />

      <section className="py-14 md:py-28">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-3">
            {COMMITTEE.map((c, i) => (
              <Reveal key={i} delay={i * 90}>
                <div className="flex h-full flex-col items-center rounded-lg border border-[var(--hair)] bg-card p-8 text-center">
                  <div className="h-28 w-28 overflow-hidden rounded-full bg-navy shadow-[0_10px_26px_rgba(14,42,82,0.14)] ring-1 ring-[var(--hair)]">
                    {c.img ? (
                      <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover object-top" />
                    ) : (
                      <div className="grid h-full place-items-center bg-gradient-to-br from-navy to-navy-deep font-serif text-[30px] text-gold-bright">{initials(c.name)}</div>
                    )}
                  </div>
                  <div className="mt-5 label text-gold">{c.role}</div>
                  <h3 className="mt-2 font-serif text-[22px] font-medium text-navy">{c.name}</h3>
                  <p className="mt-1 text-[13px] text-muted">{c.org}</p>
                  <div className="mt-5 w-full space-y-2.5 border-t border-[var(--hair)] pt-5 text-[14px] text-ink">
                    <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2.5 transition hover:text-navy"><Phone size={15} className="text-gold" /> {c.phone}</a>
                    <a href={`mailto:${c.email}`} className="flex items-center justify-center gap-2.5 transition hover:text-navy"><Mail size={15} className="text-gold" /> {c.email}</a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1fr]">
            <Reveal className="flex flex-col justify-center rounded-xl border border-[var(--hair)] bg-card p-10">
              <div className="label text-gold">Venue</div>
              <div className="mt-3 flex items-start gap-3">
                <MapPin className="mt-1 flex-shrink-0 text-gold" size={22} />
                <div>
                  <div className="font-serif text-[24px] text-navy">{VENUE.name}</div>
                  <div className="text-[15px] text-muted">{VENUE.address}</div>
                </div>
              </div>
              <Link to="/how-to-reach" className="btn-ghost mt-7 w-fit">How to reach <ArrowRight size={16} /></Link>
            </Reveal>

            <Reveal delay={100}>
              <div className="h-full min-h-[320px] overflow-hidden rounded-xl border border-[var(--hair)]">
                <iframe
                  title="Integral University location"
                  src={MAP_EMBED}
                  className="h-full min-h-[320px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
