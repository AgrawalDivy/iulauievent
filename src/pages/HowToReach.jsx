import { Helmet } from 'react-helmet-async'
import { Plane, Car, TrainFront, MapPin } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { EVENT, PAGES, VENUE, MAP_EMBED } from '../lib/eventData.js'

export default function HowToReach() {
  const modes = [
    { icon: Plane, ...VENUE.airport },
    { icon: TrainFront, ...VENUE.rail },
    { icon: Car, ...VENUE.road },
  ]
  return (
    <>
      <Helmet><title>How to Reach · {EVENT.fullName}</title></Helmet>
      <PageHeader {...PAGES.venue} intro={`${VENUE.name}, ${VENUE.address}`} />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr]">
          {/* details */}
          <div>
            <Reveal className="mb-8 flex items-start gap-3 rounded-lg border border-[var(--hair)] bg-card p-7">
              <MapPin className="mt-0.5 flex-shrink-0 text-gold" size={24} />
              <div>
                <div className="font-serif text-[24px] text-navy">{VENUE.name}</div>
                <div className="text-[15px] text-muted">{VENUE.address}</div>
              </div>
            </Reveal>
            <div className="space-y-5">
              {modes.map((m, i) => {
                const Icon = m.icon
                return (
                  <Reveal key={i} delay={i * 80}>
                    <div className="flex gap-5 rounded-lg border border-[var(--hair)] bg-card p-7">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-md bg-navy text-gold-bright">
                        <Icon size={22} />
                      </div>
                      <div>
                        <h3 className="font-serif text-[20px] text-navy">{m.label}</h3>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{m.text}</p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>

          {/* map */}
          <Reveal delay={100} className="min-h-[420px]">
            <div className="h-full overflow-hidden rounded-xl border border-[var(--hair)]">
              <iframe
                title="Integral University location"
                src={MAP_EMBED}
                className="h-full min-h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
