import { useLayoutEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plane, Car, TrainFront, Phone, Mail, ArrowRight, MapPin, CalendarDays, Landmark, UserRound } from 'lucide-react'
import Hero from '../sections/Hero.jsx'
import AccreditationStrip from '../components/AccreditationStrip.jsx'
import { EVENT, ABOUT, SCHEDULE, COMMITTEE, VENUE, MAP_EMBED } from '../lib/eventData.js'

const initials = (name) =>
  name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.|Er\.)\s*/i, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

// Decorative polka-dot cluster: dots are largest/most opaque at the anchored
// corner and shrink + fade toward the opposite side.
function PolkaCorner({ corner = 'bl', cols = 9, rows = 9, gap = 26, className = '' }) {
  const anchor = { tl: [0, 0], tr: [cols - 1, 0], bl: [0, rows - 1], br: [cols - 1, rows - 1] }[corner]
  const maxD = Math.hypot(cols - 1, rows - 1)
  const dots = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const t = 1 - Math.hypot(c - anchor[0], r - anchor[1]) / maxD // 1 at corner → 0 far away
      dots.push(
        <circle key={`${r}-${c}`} cx={c * gap + gap / 2} cy={r * gap + gap / 2} r={1 + t * 4.2} opacity={t * t * 0.42} />
      )
    }
  }
  return (
    <svg width={cols * gap} height={rows * gap} fill="#0e2a52" aria-hidden="true" className={className}>
      {dots}
    </svg>
  )
}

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

      {/* ABOUT — editorial two-column with parallax image */}
      <section id="about" className="relative overflow-hidden py-24 md:py-32">
        <PolkaCorner corner="tl" className="pointer-events-none absolute left-0 top-10 hidden lg:block" />
        <PolkaCorner corner="bl" cols={11} rows={11} gap={28} className="pointer-events-none absolute -bottom-2 left-0 hidden lg:block" />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="m-rise label text-gold">About the Meet</div>
            <h2 className="m-rise mt-4 whitespace-nowrap font-serif text-[clamp(16px,5.1vw,39px)] lg:text-[clamp(28px,2.9vw,39px)] font-normal leading-[1.05] tracking-[-0.01em] text-navy">
              {ABOUT.heading}
            </h2>
            <div className="m-line mt-7 h-px w-20 bg-gold" />
            <p className="m-rise mt-7 text-[16px] leading-[1.7] text-[#2e3a52]">
              The Association of Indian Universities (AIU) Annual General Body Meeting and National Conference of Vice Chancellors&rsquo; is being hosted by Integral University, Lucknow, Uttar Pradesh on 16th&ndash;17th March 2027, bringing together Vice Chancellors, Directors, Academic Leaders, and Policymakers from across India to deliberate on the future of higher education.
            </p>
            <p className="m-rise mt-5 text-[16px] leading-[1.7] text-[#2e3a52]">
              Centered on the theme &ldquo;[conference theme &mdash; to be announced]&rdquo;, the event focuses on innovation, research, policy dialogue, and academic collaboration &mdash; featuring interactions with apex and international bodies, general and business sessions, and discussions on emerging trends in the university system. This landmark gathering provides a platform for knowledge exchange, strategic deliberations, and sharing of best practices, contributing to a stronger, knowledge-driven, and self-reliant India.
            </p>
            <div className="m-rise mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-sharp border border-[var(--hair)] bg-card px-4 py-2.5 text-[13px] text-navy">
                <CalendarDays size={15} className="text-gold" /> {EVENT.dates}
              </span>
              <span className="inline-flex items-center gap-2 rounded-sharp border border-[var(--hair)] bg-card px-4 py-2.5 text-[13px] text-navy">
                <MapPin size={15} className="text-gold" /> {EVENT.host}
              </span>
            </div>
          </div>

          <div className="m-rise relative">
            <div data-stage className="relative h-[440px] overflow-hidden rounded-lg md:h-[560px]">
              <img data-speed="-12" src="/assets/campus-solar.jpg" alt="Integral University campus" className="absolute inset-0 h-[124%] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <div className="label text-gold-soft">The Host Campus</div>
                <div className="mt-1 font-serif text-[24px]">{EVENT.host}</div>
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
                {/* faded divider before each column (desktop) */}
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

      {/* PROGRAMME */}
      <section id="programme" className="py-24 md:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--hair)] pb-8">
            <div>
              <div className="m-rise label text-gold">Programme</div>
              <h2 className="m-rise mt-3 font-serif text-[clamp(28px,4.5vw,50px)] font-normal leading-[1.02] text-navy">Conference Schedule</h2>
            </div>
            <p className="m-rise max-w-xs text-[13px] text-muted">Indicative two-day programme &mdash; the final agenda is confirmed by the organising committee.</p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {SCHEDULE.map((d) => (
              <div key={d.day} className="m-rise overflow-hidden rounded-xl border border-[var(--hair)] bg-card">
                {/* day header */}
                <div className="flex items-center justify-between gap-4 bg-navy px-7 py-5 text-white">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">{d.day}</span>
                    <span className="font-serif text-[22px] leading-none">{d.date}</span>
                  </div>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/70">{d.theme}</span>
                </div>

                {/* sessions timeline */}
                <ul className="px-7 py-2">
                  {d.sessions.map((s, i) => (
                    <li key={i} className="group flex gap-5 border-b border-[var(--hair)] py-4 last:border-b-0">
                      {/* time + rail */}
                      <div className="flex flex-shrink-0 items-start gap-4">
                        <span className="w-14 pt-0.5 text-right font-serif text-[15px] font-medium text-navy">{s.time}</span>
                        <span className="relative mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-gold ring-4 ring-gold/15" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[15px] font-semibold text-ink">{s.title}</div>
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
              <div key={i} className="m-rise m-tilt flex h-full flex-col items-center rounded-lg border border-white/10 bg-[#0d1e3e] p-8 text-center shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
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
      <section id="venue" className="pt-12 pb-10 md:pt-14 md:pb-12">
        <div className="wrap">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--hair)] pb-5">
            <div>
              <div className="m-rise label text-gold">Venue &amp; Travel</div>
              <h2 className="m-rise mt-3 font-serif text-[clamp(28px,4.5vw,50px)] font-normal leading-[1.02] text-navy">How to reach.</h2>
            </div>
            <div className="m-rise flex items-start gap-3 text-right">
              <div>
                <div className="font-serif text-[20px] text-navy">{VENUE.name}</div>
                <div className="text-[14px] text-muted">{VENUE.address}</div>
              </div>
              <MapPin className="mt-1 flex-shrink-0 text-gold" size={22} />
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[{ icon: Plane, ...VENUE.airport }, { icon: Car, ...VENUE.road }, { icon: TrainFront, ...VENUE.rail }].map((m, i) => {
              const Icon = m.icon
              return (
                <div key={i} className="group relative m-rise m-tilt h-full overflow-hidden rounded-xl border border-[var(--hair)] bg-card p-8 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_52px_rgba(14,42,82,0.12)]">
                  {/* gold top-bar reveal on hover */}
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-soft transition-transform duration-500 group-hover:scale-x-100" />
                  {/* faint index numeral */}
                  <span className="pointer-events-none absolute right-6 top-5 font-serif text-[46px] leading-none text-navy/[0.06] transition-colors duration-300 group-hover:text-gold/20">0{i + 1}</span>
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
        </div>
      </section>

      {/* LOCATION / MAP */}
      <section id="contact" className="wrap pb-16">
        <div className="m-rise mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="label text-gold">Location</div>
            <h2 className="mt-3 font-serif text-[clamp(28px,4.5vw,50px)] font-normal leading-[1.02] text-navy">Find the venue.</h2>
          </div>
          <div className="flex items-start gap-3 text-right">
            <div>
              <div className="font-serif text-[20px] text-navy">{VENUE.name}</div>
              <div className="text-[14px] text-muted">{VENUE.address}</div>
            </div>
            <MapPin className="mt-1 flex-shrink-0 text-gold" size={22} />
          </div>
        </div>
        <div className="m-rise overflow-hidden rounded-xl border border-[var(--hair)] shadow-[0_18px_40px_rgba(14,42,82,0.1)]">
          <iframe
            title="Integral University location"
            src={MAP_EMBED}
            className="h-[380px] w-full md:h-[480px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  )
}
