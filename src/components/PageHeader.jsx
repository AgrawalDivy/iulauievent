import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageHeader({ kicker, title, image, intro }) {
  return (
    <header className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${image}')` }} />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/85 via-navy-deep/80 to-navy-deep/95" />
      <div className="wrap relative z-10 text-white">
        <nav className="flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-white/60">
          <Link to="/" className="transition hover:text-gold-soft">Home</Link>
          <ChevronRight size={13} />
          <span className="text-gold-soft">{kicker}</span>
        </nav>
        <h1 className="mt-4 font-serif text-[clamp(38px,6.5vw,86px)] font-normal leading-[0.95] tracking-[-0.01em]">
          {title}
        </h1>
        {intro && <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/80">{intro}</p>}
      </div>
    </header>
  )
}
