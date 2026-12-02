import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

// First-load screen: logo reveals, a gold progress bar fills, then the
// panel slides up to unveil the site. Shows once per full page load.
export default function Preloader() {
  const [done, setDone] = useState(false)
  const root = useRef(null)
  const logo = useRef(null)
  const sheen = useRef(null)
  const caption = useRef(null)
  const bar = useRef(null)
  const glow = useRef(null)

  useEffect(() => {
    const html = document.documentElement
    const prevOverflow = html.style.overflow
    html.style.overflow = 'hidden'
    window.scrollTo(0, 0)

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        html.style.overflow = prevOverflow
        setDone(true)
      },
    })

    tl.from(logo.current, { opacity: 0, y: 22, scale: 0.9, duration: 0.9 })
      .from(glow.current, { opacity: 0, scale: 0.6, duration: 0.9 }, '<')
      .fromTo(sheen.current, { xPercent: -140 }, { xPercent: 140, duration: 0.9, ease: 'power2.inOut' }, '-=0.45')
      .from(caption.current, { opacity: 0, y: 10, duration: 0.5 }, '-=0.4')
      .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power1.inOut' }, '-=0.7')
      .to([logo.current, caption.current, bar.current.parentElement, glow.current], { opacity: 0, y: -14, duration: 0.4, ease: 'power2.in' }, '+=0.15')
      .to(root.current, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '-=0.1')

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
      <div
        ref={glow}
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-gold/15 blur-3xl"
      />

      {/* logo with a sweeping sheen */}
      <div className="relative overflow-hidden px-2">
        <img
          ref={logo}
          src="/assets/iul-logo-white.png"
          alt="Integral University"
          className="relative z-10 h-16 w-auto md:h-20"
        />
        <span
          ref={sheen}
          className="pointer-events-none absolute inset-y-0 z-20 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />
      </div>

      <div
        ref={caption}
        className="mt-6 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-white/55"
      >
        AIU North Zone &middot; VC Meet 2026&ndash;27
      </div>

      {/* progress bar */}
      <div className="mt-8 h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
        <div
          ref={bar}
          className="h-full w-full origin-left bg-gradient-to-r from-gold via-gold-soft to-gold-bright"
        />
      </div>
    </div>
  )
}
