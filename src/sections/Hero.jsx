import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { EVENT } from '../lib/eventData.js'

export default function Hero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const ctx = gsap.context(() => {
      // one timeline scrubbed across the whole stage (0 = top, 1 = end),
      // so every step is timed by real scroll progress — no early black-out.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '#hero-stage', start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      })
      tl.to('#hero-img', { scale: 1.7, duration: 1, ease: 'none' }, 0) // photo pushes in
        .to('#hero-text', { scale: 1.45, duration: 1, ease: 'none' }, 0) // headline zooms in, stays crisp
        .to('#hero-cue', { opacity: 0, duration: 0.12, ease: 'none' }, 0) // cue fades first
        .to('#hero-text', { opacity: 0.22, duration: 0.26, ease: 'none' }, 0.74) // headline dims but stays visible — never vanishes
    }, root)

    // ensure triggers measure correctly after images/fonts settle
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const t = setTimeout(refresh, 400)

    return () => {
      ctx.revert()
      window.removeEventListener('load', refresh)
      clearTimeout(t)
    }
  }, [])

  return (
    <div id="top" ref={root}>
      <div id="hero-stage" className="relative h-[150vh]">
        <div className="sticky top-0 h-screen overflow-hidden bg-navy-deep">
          {/* zooming photo layer */}
          <div
            id="hero-img"
            className="absolute inset-0 origin-[50%_55%] bg-cover bg-center will-change-transform"
            style={{ backgroundImage: "url('/assets/campus-main.jpg')" }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(60% 46% at 50% 50%, rgba(6,18,40,.46), rgba(6,18,40,.1) 70%, transparent 100%)',
              }}
            />
          </div>

          {/* headline */}
          <div
            id="hero-text"
            className="absolute inset-0 z-[3] flex flex-col items-center justify-center px-6 text-center text-white will-change-transform [transform:translateZ(0)] [backface-visibility:hidden]"
          >
            <h1 className="font-display text-[clamp(38px,7.5vw,112px)] font-extrabold uppercase leading-[0.92] tracking-[-0.03em] text-white [text-shadow:-14px_0_28px_rgba(255,255,255,0.2),14px_0_28px_rgba(255,255,255,0.2),0_0_40px_rgba(255,255,255,0.1),0_4px_30px_rgba(0,0,0,0.65),0_1px_3px_rgba(0,0,0,0.5)]">
              Vice Chancellor&rsquo;s
              <br />
              <em className="inline-block text-[0.82em] font-extrabold normal-case not-italic text-gold-bright [text-shadow:0_4px_30px_rgba(0,0,0,0.6)]">
                Meet 2026&ndash;27
              </em>
            </h1>
            <p className="mt-6 max-w-[640px] text-[clamp(16px,2vw,21px)] font-medium text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.6)]">
              {EVENT.tagline}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link to="/register" className="btn-gold">
                Register to Attend <ArrowRight size={16} />
              </Link>
              <Link to="/#about" className="inline-flex items-center gap-2 rounded-sharp border border-white/35 px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-white/10">
                About the Meet
              </Link>
            </div>
          </div>

          {/* scroll cue */}
          <div
            id="hero-cue"
            className="absolute bottom-7 left-1/2 z-[3] -translate-x-1/2 text-[11px] uppercase tracking-[0.22em] text-white/70"
          >
            <span className="mx-auto mb-2.5 block h-10 w-px animate-pulse bg-white/50" />
            Scroll
          </div>
        </div>
      </div>
    </div>
  )
}
