import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

// First-load screen: the university logo zooms in, a slim bar loads,
// then the logo lifts up and the panel slides away to reveal the site.
// Shows once per full page load.
export default function Preloader() {
  const [done, setDone] = useState(false)
  const root = useRef(null)
  const logo = useRef(null)
  const sheen = useRef(null)
  const bar = useRef(null)
  const barWrap = useRef(null)
  const glow = useRef(null)

  useEffect(() => {
    const html = document.documentElement
    const prevOverflow = html.style.overflow

    // Respect reduced-motion: skip the intro animation entirely.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      return
    }

    html.style.overflow = 'hidden'
    window.scrollTo(0, 0)

    const tl = gsap.timeline({
      onComplete: () => {
        html.style.overflow = prevOverflow
        setDone(true)
      },
    })

    tl
      // logo ZOOMS IN (small -> slight overshoot -> settle) with glow
      .from(glow.current, { opacity: 0, scale: 0.4, duration: 1, ease: 'power2.out' }, 0)
      .fromTo(
        logo.current,
        { opacity: 0, scale: 0.45, filter: 'blur(6px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.15, ease: 'back.out(1.6)' },
        0,
      )
      // sheen sweep across the logo
      .fromTo(sheen.current, { xPercent: -160 }, { xPercent: 160, duration: 0.9, ease: 'power2.inOut' }, 0.6)
      // slim loading bar fills
      .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power1.inOut' }, 0.35)
      // logo LIFTS / MOVES up, bar fades
      .to(barWrap.current, { opacity: 0, duration: 0.3 }, '+=0.15')
      .to(glow.current, { opacity: 0, duration: 0.4 }, '<')
      .to(logo.current, { y: -70, scale: 1.08, duration: 0.6, ease: 'power3.inOut' }, '<')
      // panel slides away to reveal the site
      .to(root.current, { yPercent: -100, duration: 0.85, ease: 'power4.inOut' }, '-=0.25')

    return () => {
      html.style.overflow = prevOverflow
      tl.kill()
    }
  }, [])

  if (done) return null

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-[#15233d]"
    >
      {/* soft gold glow behind the logo */}
      <div ref={glow} className="pointer-events-none absolute h-80 w-80 rounded-full bg-gold/15 blur-3xl" />

      {/* university logo (zooms in) with a sheen sweep */}
      <div className="relative overflow-hidden px-2">
        <img
          ref={logo}
          src="/assets/iul-logo-white.png"
          alt="Integral University"
          className="relative z-10 h-32 w-auto max-w-[90vw] object-contain will-change-transform md:h-44"
        />
        <span
          ref={sheen}
          className="pointer-events-none absolute inset-y-0 z-20 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
        />
      </div>

      {/* slim loading bar */}
      <div ref={barWrap} className="mt-10 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
        <div
          ref={bar}
          className="h-full w-full origin-left bg-gradient-to-r from-gold via-gold-soft to-gold-bright"
        />
      </div>
    </div>
  )
}
