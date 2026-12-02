import { Star } from 'lucide-react'
import { ACCREDITATIONS } from '../lib/eventData.js'

export default function AccreditationStrip() {
  return (
    <div className="relative z-10 border-y border-gold/40 bg-navy-deep text-white">
      <div className="flex flex-wrap items-stretch justify-center">
        {ACCREDITATIONS.map((a, i) => (
          <div
            key={i}
            className={`flex items-center gap-2.5 border-l border-white/10 px-5 py-3 first:border-l-0 ${
              a.highlight ? 'bg-gold/10' : ''
            }`}
          >
            <Star
              size={14}
              className={a.highlight ? 'fill-gold-bright text-gold-bright' : 'fill-gold text-gold'}
            />
            <div className="leading-tight">
              <div className={`text-[13px] font-bold ${a.highlight ? 'text-gold-bright' : 'text-white'}`}>
                {a.label}
              </div>
              <div className="mt-0.5 text-[10px] uppercase tracking-[0.1em] text-white/55">{a.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
