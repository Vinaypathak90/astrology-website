import { Link } from 'react-router-dom'
import { BrandEmblem } from './CelestialMotifs'

export default function Logo({ to = '/', variant = 'light' }) {
  const isLight = variant === 'light'

  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="Divya Drishti Home"
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? 'bg-white/95 ring-2 ring-amber-glow/80 shadow-md'
            : 'bg-ivory ring-1 ring-gold/60 shadow-xs'
        }`}
      >
        <BrandEmblem className="h-9 w-9" />
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5 text-xl sm:text-2xl">
          <span
            className={`font-display font-bold tracking-tight ${
              isLight ? 'text-white' : 'text-ruby'
            }`}
          >
            Divya
          </span>
          <span
            className={`font-brush -rotate-1 text-2xl sm:text-[1.65rem] ${
              isLight ? 'text-amber-glow' : 'text-saffron'
            }`}
          >
            Drishti
          </span>
        </div>
        <span
          className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] ${
            isLight ? 'text-white/80' : 'text-ink-muted'
          }`}
        >
          Vedic &bull; Tarot &bull; Reiki
        </span>
      </div>
    </Link>
  )
}
