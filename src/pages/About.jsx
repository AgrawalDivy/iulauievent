import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { EVENT, PAGES, ABOUT, OBJECTIVES, PILLARS } from '../lib/eventData.js'

export default function About() {
  return (
    <>
      <Helmet><title>About · {EVENT.fullName}</title></Helmet>
      <PageHeader {...PAGES.about} intro={EVENT.tagline} />

      {/* Overview */}
      <section className="border-b border-[var(--hair)] py-14 md:py-24">
        <div className="wrap max-w-[860px]">
          <Reveal>
            <div className="label text-gold">Overview</div>
            <div className="mt-6 space-y-5 text-[17px] leading-[1.7] text-[#2e3a52]">
              <p>
                The <span className="font-medium text-navy">Association of Indian Universities (AIU) Annual General Body Meeting and National Conference of Vice Chancellors&rsquo;</span> is being hosted by Integral University, Lucknow, Uttar Pradesh on <span className="font-medium text-navy">16th&ndash;17th March 2027</span>. The conference brings together Vice Chancellors, Directors, Academic Leaders, and Policymakers from across India to deliberate on the future of higher education.
              </p>
              <p>
                Centered on the theme <span className="italic text-muted">&ldquo;[conference theme &mdash; to be announced]&rdquo;</span>, the event focuses on innovation, research, policy dialogue, and academic collaboration. It features interactions with apex and international bodies, general and business sessions, and discussions on emerging trends in the university system.
              </p>
              <p>
                This landmark gathering provides a platform for knowledge exchange, strategic deliberations, and sharing of best practices, contributing to a stronger, knowledge-driven, and self-reliant India.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-14 md:py-28">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="label text-gold">The Convening Idea</div>
            <h2 className="mt-4 whitespace-nowrap font-serif text-[clamp(16px,5.1vw,39px)] lg:text-[clamp(28px,2.9vw,39px)] font-normal leading-[1.03] text-navy">{ABOUT.heading}</h2>
            <div className="mt-7 h-px w-20 bg-gold" />
            <p className="mt-7 font-serif text-[clamp(19px,2.3vw,24px)] leading-[1.5] text-[#2e3a52]">
              Convened by the <span className="text-navy">{EVENT.convenedBy}</span> and hosted by {EVENT.hostShort}, the North Zone Vice Chancellors&rsquo; Meet brings the heads of the region&rsquo;s universities together for two days of dialogue.
            </p>
            <p className="mt-5 text-[16px] leading-relaxed text-muted">{ABOUT.body}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-lg border border-[var(--hair)] bg-card p-8">
              <div className="label text-gold">Objectives</div>
              <ul className="mt-5 space-y-4">
                {OBJECTIVES.map((o, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                    <Check size={18} className="mt-0.5 flex-shrink-0 text-gold" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-[var(--hair)] pt-5 text-[12px] text-muted">Objectives are indicative and will be finalised by the organising committee.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Programme pillars */}
      <section id="programme" className="bg-[#efece3] py-14 md:py-28">
        <div className="wrap">
          <Reveal className="mb-12 text-center">
            <div className="label text-gold">Programme Pillars</div>
            <h2 className="mt-3 font-serif text-[clamp(28px,4.5vw,50px)] font-normal text-navy">Three conversations.</h2>
            <p className="mx-auto mt-3 max-w-md text-[13px] text-muted">Indicative focus areas &mdash; the final agenda is set by the organising committee.</p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.no} delay={i * 90}>
                <div className="group h-full overflow-hidden rounded-lg border border-[var(--hair)] bg-card p-9 transition hover:-translate-y-1.5 hover:shadow-[0_26px_52px_rgba(14,42,82,0.12)]">
                  <div className="font-serif text-[52px] leading-none text-gold/90">{p.no}</div>
                  <h3 className="mt-5 font-serif text-[23px] font-medium text-navy">{p.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-14 md:py-20 text-center">
        <Reveal>
          <h2 className="font-serif text-[clamp(26px,4vw,44px)] text-navy">Be part of the conversation.</h2>
          <Link to="/register" className="btn-primary mt-7">Register to Attend <ArrowRight size={16} /></Link>
        </Reveal>
      </section>
    </>
  )
}
