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

      {/* patrons — hierarchy / org chart */}
      <section className="overflow-hidden py-14 md:py-24">
        <div className="wrap text-center">
          <Reveal className="mb-12">
            <div className="label text-gold">Patrons &amp; Leadership</div>
            <h2 className="mt-3 font-serif text-[clamp(28px,4vw,46px)] text-navy">Guiding the Meet.</h2>
            <p className="mx-auto mt-3 max-w-xl text-[14px] text-muted">The leadership of Integral University, the host institution.</p>
          </Reveal>

          {(() => {
            const chief = PATRONS.find((g) => g.title === 'Chief Patron')?.members[0]
            const tiers = PATRONS.filter((g) => g.title !== 'Chief Patron')
            return (
              <>
                {chief && (
                  <Reveal>
                    <div className="text-center">
                      <span className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-bright to-gold px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-navy-deep shadow-[0_6px_16px_rgba(194,154,69,0.35)]">★ Chief Patron</span>
                      <div className="relative mx-auto aspect-square w-52 overflow-hidden rounded-full bg-navy shadow-[0_20px_48px_rgba(14,42,82,0.26)] ring-2 ring-gold">
                        {chief.img ? (
                          <img src={chief.img} alt={chief.name} loading="lazy" className="h-full w-full object-cover object-top" />
                        ) : (
                          <div className="grid h-full place-items-center bg-gradient-to-br from-navy to-navy-deep font-serif text-[52px] text-gold-bright">{initials(chief.name)}</div>
                        )}
                      </div>
                      <div className="mt-5 font-serif text-[22px] font-semibold text-navy">{chief.name}</div>
                      <div className="mt-1 text-[13px] font-medium text-gold">{chief.office}</div>
                    </div>
                  </Reveal>
                )}

                {tiers.map((group) => (
                  <div key={group.title}>
                    <div className="mx-auto my-8 h-9 w-px bg-[var(--hair)]" />
                    <Reveal className="relative mb-9">
                      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--hair)]" />
                      <div className="flex justify-center">
                        <span className="relative bg-paper px-4 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">{group.title}</span>
                      </div>
                    </Reveal>
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-10">
                      {group.members.map((m, mi) => (
                        <Reveal key={mi} delay={mi * 50} className="w-[172px]">
                          <div className="group text-center">
                            <div className="relative mx-auto aspect-square w-36 overflow-hidden rounded-full bg-navy shadow-[0_12px_30px_rgba(14,42,82,0.16)] ring-1 ring-[var(--hair)] transition duration-300 group-hover:-translate-y-1 group-hover:ring-gold">
                              {m.img ? (
                                <img src={m.img} alt={m.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                              ) : (
                                <div className="grid h-full place-items-center bg-gradient-to-br from-navy to-navy-deep font-serif text-[36px] text-gold-bright">{initials(m.name)}</div>
                              )}
                            </div>
                            <div className="mt-3 font-serif text-[15.5px] font-semibold leading-tight text-navy">{m.name}</div>
                            <div className="mt-1 text-[12px] text-gold">{m.office}</div>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )
          })()}
        </div>
      </section>

      {/* relevant officers with contacts */}
      <section className="bg-paper py-14 md:py-24">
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
      <section className="py-14 md:py-24">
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
