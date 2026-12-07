import { useEffect, useState } from 'react'
import PolkaCorner from './PolkaCorner.jsx'

// Live countdown to the opening of the Meet (16 March 2027, 09:00 IST).
const TARGET = new Date('2027-03-16T09:00:00+05:30').getTime()

function remaining() {
  const diff = Math.max(0, TARGET - Date.now())
  return {
    Days: Math.floor(diff / 86400000),
    Hours: Math.floor(diff / 3600000) % 24,
    Minutes: Math.floor(diff / 60000) % 60,
    Seconds: Math.floor(diff / 1000) % 60,
  }
}

export default function Countdown() {
  const [t, setT] = useState(remaining)

  useEffect(() => {
    const id = setInterval(() => setT(remaining()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = ['Days', 'Hours', 'Minutes', 'Seconds']

  return (
    <section className="relative overflow-hidden bg-[#0c1f3f] text-white">
      {/* gold hairlines + polka motif to match the site */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <PolkaCorner corner="tr" fill="#c29a45" className="pointer-events-none absolute right-0 top-6 hidden opacity-70 lg:block" />
      <PolkaCorner corner="bl" fill="#c29a45" className="pointer-events-none absolute bottom-4 left-0 hidden opacity-70 lg:block" />

      <div className="wrap relative py-12 text-center md:py-16">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/50" />
          <span className="text-[13px] font-bold uppercase tracking-[0.28em] text-gold">Counting Down</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/50" />
        </div>
        <h2 className="mt-4 font-serif text-[clamp(24px,4vw,40px)] font-normal leading-[1.1] text-white">
          Until the North Zone convenes
        </h2>

        <div className="mt-9 flex items-start justify-center gap-3 sm:gap-5 md:gap-7">
          {units.map((u) => (
            <div key={u} className="flex flex-col items-center">
              <div className="min-w-[66px] border border-white/10 bg-white/[0.03] px-3 py-4 sm:min-w-[92px] sm:px-6 sm:py-5">
                <span className="block font-display text-[clamp(30px,6vw,56px)] font-extrabold leading-none text-gold-bright [font-variant-numeric:tabular-nums]">
                  {String(t[u]).padStart(2, '0')}
                </span>
              </div>
              <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55 sm:text-[11px]">{u}</span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[13px] text-white/50">16&ndash;17 March 2027 &middot; Integral University, Lucknow</p>
      </div>
    </section>
  )
}
