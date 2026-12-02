import { Helmet } from 'react-helmet-async'
import { Phone, Mail } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { EVENT, PAGES, PATRONS, COMMITTEE, SUB_COMMITTEES } from '../lib/eventData.js'

const initials = (name) =>
  name
    .replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.|Er\.)\s*/i, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

export default function Committee() {
  return (
    <>
      <Helmet><title>Committee · {EVENT.fullName}</title></Helmet>
      <PageHeader {...PAGES.committee} intro="The Meet is organised by Integral University in coordination with the Association of Indian Universities." />

      {/* patrons */}
      <section className="py-20 md:py-24">
        <div className="wrap">
          <Reveal className="mb-14">
            <div className="label text-gold">Patrons & Leadership</div>
            <h2 className="mt-3 font-serif text-[clamp(28px,4vw,46px)] text-navy">Guiding the Meet.</h2>
            <p className="mt-3 max-w-xl text-[14px] text-muted">The leadership of Integral University, the host institution.</p>
          </Reveal>

          {PATRONS.map((group, gi) => (
            <div key={gi} className="mb-14 last:mb-0">
              <Reveal className="mb-6 flex items-center gap-4">
                <span className="label whitespace-nowrap text-gold">{group.title}</span>
                <span className="h-px flex-1 bg-[var(--hair)]" />
              </Reveal>
              <div className={`grid justify-items-center gap-x-6 gap-y-12 ${group.members.length === 1 ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'}`}>
                {group.members.map((m, mi) => {
                  const chief = group.title === 'Chief Patron'
                  return (
                    <Reveal key={mi} delay={mi * 50} className="w-full">
                      <div className="group mx-auto text-center">
                        <div className={`relative mx-auto aspect-square overflow-hidden rounded-full bg-navy shadow-[0_14px_36px_rgba(14,42,82,0.16)] ring-1 ring-[var(--hair)] ${chief ? 'max-w-[220px]' : 'max-w-[190px]'}`}>
                          {m.img ? (
                            <img src={m.img} alt={m.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                          ) : (
                            <div className="grid h-full place-items-center bg-gradient-to-br from-navy to-navy-deep font-serif text-[44px] text-gold-bright">{initials(m.name)}</div>
                          )}
                        </div>
                        <div className="mx-auto mt-5 max-w-[230px]">
                          <div className="font-serif text-[19px] font-semibold text-navy">{m.name}</div>
                          <div className="mt-1 text-[13px] font-medium text-gold">{m.office}</div>
                        </div>
                      </div>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* relevant officers with contacts */}
      <section className="bg-[#efece3] py-20 md:py-24">
        <div className="wrap">
          <Reveal className="mb-12">
            <div className="label text-gold">Relevant Officers</div>
            <h2 className="mt-3 font-serif text-[clamp(28px,4vw,46px)] text-navy">Who to contact.</h2>
          </Reveal>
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
        </div>
      </section>

      {/* sub-committees */}
      <section className="py-20 md:py-24">
        <div className="wrap">
          <Reveal className="mb-10">
            <div className="label text-gold">Sub-Committees</div>
            <h2 className="mt-3 font-serif text-[clamp(28px,4vw,46px)] text-navy">Working groups.</h2>
            <p className="mt-3 max-w-xl text-[14px] text-muted">Members of the following sub-committees will be announced by Integral University.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SUB_COMMITTEES.map((s, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="flex items-center gap-4 rounded-sharp border border-[var(--hair)] bg-card px-6 py-5">
                  <span className="font-serif text-[22px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[15px] text-navy">{s}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
