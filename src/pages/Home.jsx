import { useLayoutEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plane, Car, TrainFront, Phone, Mail, ArrowRight, MapPin, CalendarDays, Landmark, UserRound } from 'lucide-react'
import Hero from '../sections/Hero.jsx'
import AccreditationStrip from '../components/AccreditationStrip.jsx'
import Countdown from '../components/Countdown.jsx'
import PolkaCorner from '../components/PolkaCorner.jsx'
import { EVENT, ABOUT, SCHEDULE, COMMITTEE, VENUE, MAP_EMBED } from '../lib/eventData.js'

const initials = (name) =>
  name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.|Er\.)\s*/i, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

export default function Home() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scope = root.current

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set('.m-rise', { opacity: 1, y: 0 })
        gsap.set('.m-line', { scaleX: 1 })
        return
      }

      // staggered rise-in, grouped as each section enters
      gsap.set('.m-rise', { opacity: 0, y: 46 })
      ScrollTrigger.batch('.m-rise', {
        start: 'top 88%',
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, overwrite: true }),
      })

      // parallax layers
      gsap.utils.toArray('[data-speed]').forEach((el) => {
        gsap.to(el, {
          yPercent: parseFloat(el.dataset.speed),
          ease: 'none',
          scrollTrigger: { trigger: el.closest('[data-stage]') || el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      // slow zoom on image bands
      gsap.utils.toArray('.m-zoom').forEach((el) => {
        gsap.fromTo(el, { scale: 1.25 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      // gold divider lines draw in
      gsap.set('.m-line', { scaleX: 0, transformOrigin: 'left' })
      gsap.utils.toArray('.m-line').forEach((el) => {
        gsap.to(el, { scaleX: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } })
      })
    }, scope)

    // interactive 3D tilt on cursor
    const handlers = []
    if (!reduce) {
      scope.querySelectorAll('.m-tilt').forEach((el) => {
        const move = (e) => {
          const r = el.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width - 0.5
          const py = (e.clientY - r.top) / r.height - 0.5
          gsap.to(el, { rotateY: px * 7, rotateX: -py * 7, y: -6, duration: 0.4, ease: 'power2.out', transformPerspective: 900, transformOrigin: 'center' })
        }
        const leave = () => gsap.to(el, { rotateY: 0, rotateX: 0, y: 0, duration: 0.6, ease: 'power3.out' })
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        handlers.push([el, move, leave])
      })
    }

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const t = setTimeout(refresh, 500)

    return () => {
      ctx.revert()
      handlers.forEach(([el, m, l]) => { el.removeEventListener('pointermove', m); el.removeEventListener('pointerleave', l) })
      window.removeEventListener('load', refresh)
      clearTimeout(t)
    }
  }, [])

  return (
    <div ref={root}>
      <Helmet>
        <title>{EVENT.fullName} · {EVENT.host}</title>
      </Helmet>

      <Hero />
      <AccreditationStrip />

      {/* 01 · ABOUT — bold asymmetric with full-bleed image */}
      <section id="about" className="relative overflow-hidden bg-paper py-20 md:py-32">
        <PolkaCorner corner="bl" cols={11} rows={11} gap={28} className="pointer-events-none absolute -bottom-2 left-0 hidden opacity-60 lg:block" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div className="m-rise text-[13px] font-bold uppercase tracking-[0.24em] text-gold">About the Meet</div>
            <h2 className="m-rise mt-3 font-display text-[clamp(34px,5.6vw,72px)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-navy">
              North Zone,<br />
              <span className="text-gold">in one chamber.</span>
            </h2>
            <div className="m-line mt-7 h-1.5 w-24 bg-gold" />
            <p className="m-rise mt-7 text-[16px] leading-[1.75] text-[#2e3a52]">
              The Association of Indian Universities (AIU) Annual General Body Meeting and National Conference of Vice Chancellors&rsquo; is being hosted by Integral University, Lucknow, Uttar Pradesh on 16th&ndash;17th March 2027, bringing together Vice Chancellors, Directors, Academic Leaders, and Policymakers from across India to deliberate on the future of higher education.
            </p>
            <p className="m-rise mt-5 text-[16px] leading-[1.75] text-[#2e3a52]">
              Centered on the theme &ldquo;[conference theme &mdash; to be announced]&rdquo;, the event focuses on innovation, research, policy dialogue, and academic collaboration &mdash; featuring interactions with apex and international bodies, general and business sessions, and discussions on emerging trends in the university system.
            </p>
            <div className="m-rise mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-white">
                <CalendarDays size={15} className="text-gold-bright" /> {EVENT.dates}
              </span>
              <span className="inline-flex items-center gap-2 border-2 border-navy px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-navy">
                <MapPin size={15} className="text-gold" /> {EVENT.host}
              </span>
            </div>
          </div>

          <div className="m-rise relative">
            {/* bold offset accent block peeking behind the image */}
            <div className="absolute -right-3 -top-3 z-0 hidden h-28 w-28 bg-gold/80 lg:block" />
            <div data-stage className="relative z-10 aspect-[4/5] overflow-hidden">
              <img data-speed="-12" src="/assets/campus-solar.jpg" alt="Integral University campus" className="absolute inset-0 h-[124%] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent" />
              <div className="absolute bottom-0 left-0 bg-gold px-6 py-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-navy-deep/70">The Host Campus</div>
                <div className="font-display text-[20px] font-extrabold uppercase leading-tight text-navy-deep">Integral University</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AT A GLANCE */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        {/* fine gold hairlines top & bottom + soft center glow */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-[520px] -translate-x-1/2 rounded-full bg-gold/[0.06] blur-3xl" />

        <div className="wrap relative py-10 md:py-12">
          {/* crafted section header */}
          <div className="m-rise mb-9 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
            <span className="text-[15px] font-bold uppercase tracking-[0.3em] text-gold">At a Glance</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
          </div>

          <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: CalendarDays, value: EVENT.dates, label: 'Dates' },
              { icon: MapPin, value: 'Integral University, Lucknow', label: 'Venue' },
              { icon: Landmark, value: 'AIU with Integral University', label: 'Organised by' },
              { icon: UserRound, value: 'Prof. Furqan Qamar', sub: 'Vice Chancellor', label: 'Host' },
            ].map(({ icon: Icon, ...f }, i) => (
              <div key={f.label} className="group relative m-rise px-6 text-center">
                {i !== 0 && (
                  <span className="absolute inset-y-1 left-0 hidden w-px bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />
                )}
                <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.07] text-gold shadow-[0_0_0_4px_rgba(194,154,69,0.04)] transition duration-300 group-hover:border-gold/55 group-hover:bg-gold/[0.12]">
                  <Icon size={19} strokeWidth={1.6} />
                </span>
                <span className="block text-[10px] font-semibold uppercase leading-tight tracking-[0.22em] text-gold/80">{f.label}</span>
                <span className="mx-auto mt-2 block h-px w-6 bg-gold/30" />
                <b className="mt-3 block font-serif text-[clamp(18px,1.7vw,23px)] font-normal leading-[1.25] text-white">{f.value}</b>
                {f.sub && <span className="mt-1 block text-[12px] font-normal italic text-white/55">({f.sub})</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ATTEND */}
      <section className="relative overflow-hidden bg-[#efece3] py-16 md:py-28">
        <PolkaCorner corner="tr" className="pointer-events-none absolute right-0 top-10 hidden lg:block" />
        <PolkaCorner corner="bl" className="pointer-events-none absolute bottom-6 left-0 hidden lg:block" />
        <div className="wrap relative">
          <div className="mb-10 text-center">
            <div className="m-rise label text-gold">Why Attend</div>
            <h2 className="m-rise mt-3 font-serif text-[clamp(28px,4.5vw,50px)] font-normal leading-[1.02] text-navy">A seat at the table.</h2>
            <p className="m-rise mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              Two days where the North Zone&rsquo;s academic leadership sets a shared agenda for higher education.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Landmark, title: 'Shape Policy', text: 'Help set the North Zone&rsquo;s agenda on governance, autonomy and reform.' },
              { icon: UserRound, title: 'Connect with Peers', text: 'Meet Vice Chancellors, Directors and academic leaders from across India.' },
              { icon: CalendarDays, title: 'Two Focused Days', text: 'Candid general and business sessions in place of ceremony.' },
              { icon: MapPin, title: 'The Host Campus', text: 'Experience Integral University&rsquo;s NAAC A+ campus and Lucknow&rsquo;s hospitality.' },
            ].map((r, i) => {
              const Icon = r.icon
              return (
                <div key={i} className="group relative m-rise m-tilt h-full overflow-hidden rounded-none border border-[var(--hair)] bg-card p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_52px_rgba(14,42,82,0.12)]">
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-soft transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-deep text-gold-bright ring-1 ring-gold/30 shadow-[0_8px_20px_rgba(14,42,82,0.18)] transition group-hover:ring-gold/60">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-5 font-serif text-[20px] text-navy">{r.title}</h3>
                  <span className="mt-3 block h-px w-10 bg-gold/40 transition-all duration-500 group-hover:w-16" />
                  <p className="mt-3 text-[14px] leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: r.text }} />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Countdown />

      {/* PROGRAMME */}
      <section id="programme" className="relative overflow-hidden py-16 md:py-28">
        <PolkaCorner corner="tr" className="pointer-events-none absolute right-0 top-10 hidden lg:block" />
        <PolkaCorner corner="bl" className="pointer-events-none absolute bottom-6 left-0 hidden lg:block" />
        <div className="wrap relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="m-rise text-[13px] font-bold uppercase tracking-[0.24em] text-gold">Programme</div>
              <h2 className="m-rise mt-3 font-display text-[clamp(34px,5.6vw,72px)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-navy">Conference Schedule</h2>
            </div>
            <p className="m-rise max-w-xs text-[13px] text-muted">Indicative two-day programme &mdash; the final agenda is confirmed by the organising committee.</p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {SCHEDULE.map((d, di) => (
              <div key={d.day} className="m-rise overflow-hidden border-2 border-navy bg-card">
                {/* day header */}
                <div className="flex items-center justify-between gap-4 bg-navy px-7 py-6 text-white">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-bright">{d.day}</span>
                    <div className="mt-1 font-display text-[clamp(20px,2.4vw,28px)] font-extrabold uppercase leading-none">{d.date}</div>
                  </div>
                  <span className="border border-white/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white/75">{d.theme}</span>
                </div>

                {/* sessions timeline */}
                <ul className="px-7 py-2">
                  {d.sessions.map((s, i) => (
                    <li key={i} className="group flex gap-5 border-b border-[var(--hair)] py-4 last:border-b-0">
                      <div className="flex flex-shrink-0 items-start gap-4">
                        <span className="w-14 pt-0.5 text-right font-display text-[14px] font-extrabold text-navy">{s.time}</span>
                        <span className="relative mt-1.5 h-2.5 w-2.5 flex-shrink-0 bg-gold" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[15px] font-bold text-ink">{s.title}</div>
                        {s.detail && <div className="mt-0.5 text-[13px] leading-relaxed text-muted">{s.detail}</div>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* COMMITTEE / OFFICERS */}
      <section id="committee" className="relative overflow-hidden bg-navy-deep py-14 md:py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="wrap relative">
          <div className="mb-8 text-center">
            <div className="m-rise label text-gold-soft">Organising Committee</div>
            <h2 className="m-rise mt-3 font-serif text-[clamp(28px,4.5vw,50px)] font-normal leading-[1.02] text-white">Relevant officers.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {COMMITTEE.map((c, i) => (
              <div key={i} className="m-rise m-tilt flex h-full flex-col items-center rounded-none border border-white/10 bg-[#0d1e3e] p-8 text-center shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
                <div className="h-28 w-28 overflow-hidden rounded-full bg-navy shadow-[0_10px_26px_rgba(0,0,0,0.35)] ring-2 ring-gold ring-offset-2 ring-offset-[#0d1e3e]">
                  {c.img ? (
                    <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover object-top" />
                  ) : (
                    <div className="grid h-full place-items-center bg-gradient-to-br from-gold-soft to-gold font-serif text-[30px] font-semibold text-navy-deep">{initials(c.name)}</div>
                  )}
                </div>
                <div className="mt-5 label text-gold">{c.role}</div>
                <h3 className="mt-2 font-serif text-[22px] font-medium text-white">{c.name}</h3>
                <p className="mt-1 text-[13px] text-white/55">{c.org}</p>
                <div className="mt-5 w-full space-y-2.5 border-t border-white/10 pt-5 text-[14px] text-white/80">
                  <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2.5 transition hover:text-gold"><Phone size={15} className="text-gold" /> {c.phone}</a>
                  <a href={`mailto:${c.email}`} className="flex items-center justify-center gap-2.5 transition hover:text-gold"><Mail size={15} className="text-gold" /> {c.email}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VENUE */}
      <section id="venue" className="relative overflow-hidden pt-12 pb-16 md:pt-14 md:pb-20">
        <PolkaCorner corner="tr" className="pointer-events-none absolute right-0 top-6 hidden lg:block" />
        <PolkaCorner corner="bl" className="pointer-events-none absolute bottom-4 left-0 hidden lg:block" />
        <div className="wrap relative">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-6 border-b-2 border-navy pb-6">
            <div>
              <div className="m-rise text-[13px] font-bold uppercase tracking-[0.24em] text-gold">Venue &amp; Travel</div>
              <h2 className="m-rise mt-3 font-display text-[clamp(34px,5.6vw,72px)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-navy">How to reach.</h2>
            </div>
            <div className="m-rise flex items-start gap-3 text-right">
              <div>
                <div className="font-display text-[18px] font-extrabold uppercase text-navy">{VENUE.name}</div>
                <div className="text-[14px] text-muted">{VENUE.address}</div>
              </div>
              <MapPin className="mt-1 flex-shrink-0 text-gold" size={22} />
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[{ icon: Plane, ...VENUE.airport }, { icon: Car, ...VENUE.road }, { icon: TrainFront, ...VENUE.rail }].map((m, i) => {
              const Icon = m.icon
              return (
                <div key={i} className="group relative m-rise m-tilt h-full overflow-hidden rounded-none border border-[var(--hair)] bg-card p-8 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_52px_rgba(14,42,82,0.12)]">
                  {/* gold top-bar reveal on hover */}
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-soft transition-transform duration-500 group-hover:scale-x-100" />
                  {/* icon medallion */}
                  <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-deep text-gold-bright ring-1 ring-gold/30 shadow-[0_8px_20px_rgba(14,42,82,0.18)] transition group-hover:ring-gold/60">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-6 font-serif text-[21px] text-navy">{m.label}</h3>
                  <span className="mt-3 block h-px w-10 bg-gold/40 transition-all duration-500 group-hover:w-16" />
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{m.text}</p>
                </div>
              )
            })}
          </div>

          {/* map */}
          <div id="contact" className="m-rise mt-6 overflow-hidden rounded-xl border border-[var(--hair)] shadow-[0_18px_40px_rgba(14,42,82,0.1)]">
            <iframe
              title="Integral University location"
              src={MAP_EMBED}
              className="h-[380px] w-full md:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
