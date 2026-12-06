import { ZODIAC_DATA } from '../data/siteContent'

export function ZodiacGlyph({ id, className = 'w-6 h-6' }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': 'true',
  }

  switch (id) {
    case 'aries':
      return (
        <svg {...props}>
          <path d="M12 21V9" />
          <path d="M12 9C12 5.5 9 3.5 6.5 4.5C4 5.5 4 9 6.5 9.5" />
          <path d="M12 9C12 5.5 15 3.5 17.5 4.5C20 5.5 20 9 17.5 9.5" />
        </svg>
      )
    case 'taurus':
      return (
        <svg {...props}>
          <circle cx="12" cy="14" r="5.5" />
          <path d="M5.5 4.5C6.5 7.5 9 8.5 12 8.5C15 8.5 17.5 7.5 18.5 4.5" />
        </svg>
      )
    case 'gemini':
      return (
        <svg {...props}>
          <path d="M5 4.5C8 6 16 6 19 4.5" />
          <path d="M5 19.5C8 18 16 18 19 19.5" />
          <path d="M9 5.5V18.5" />
          <path d="M15 5.5V18.5" />
        </svg>
      )
    case 'cancer':
      return (
        <svg {...props}>
          <circle cx="7" cy="9" r="3" />
          <path d="M9.5 7C13 5.5 17.5 6.5 19.5 9.5" />
          <circle cx="17" cy="15" r="3" />
          <path d="M14.5 17C11 18.5 6.5 17.5 4.5 14.5" />
        </svg>
      )
    case 'leo':
      return (
        <svg {...props}>
          <circle cx="7.5" cy="14.5" r="3" />
          <path d="M9.5 12C10.5 7.5 14 5 16.5 6.5C19 8 17.5 13 15 15.5C13.5 17 15 19.5 18 19" />
        </svg>
      )
    case 'virgo':
      return (
        <svg {...props}>
          <path d="M5 6V17" />
          <path d="M5 9C5 6.5 8.5 6.5 8.5 9V17" />
          <path d="M8.5 9C8.5 6.5 12 6.5 12 9V17" />
          <path d="M12 9C12 6.5 15.5 6.5 15.5 9V14.5C15.5 17.5 18.5 19 20 17" />
          <path d="M15.5 12.5C18.5 11.5 19.5 14 17 16.5C15.5 18 13.5 19 12 19.5" />
        </svg>
      )
    case 'libra':
      return (
        <svg {...props}>
          <path d="M4 18.5H20" />
          <path d="M4 14.5H8.5C8 11.5 9.5 9 12 9C14.5 9 16 11.5 15.5 14.5H20" />
        </svg>
      )
    case 'scorpio':
      return (
        <svg {...props}>
          <path d="M4.5 6V16.5" />
          <path d="M4.5 9C4.5 6.5 8.5 6.5 8.5 9V16.5" />
          <path d="M8.5 9C8.5 6.5 12.5 6.5 12.5 9V16.5C12.5 18.5 15 19.5 17 18L20 15.5" />
          <path d="M17.5 15.5H20V18" />
        </svg>
      )
    case 'sagittarius':
      return (
        <svg {...props}>
          <path d="M5 19L19 5" />
          <path d="M12 5H19V12" />
          <path d="M6.5 12.5L11.5 17.5" />
        </svg>
      )
    case 'capricorn':
      return (
        <svg {...props}>
          <path d="M4.5 6.5L8 16L11.5 7.5C12.5 5.5 15 6 15 8.5V16.5" />
          <circle cx="17" cy="15" r="2.8" />
          <path d="M15 17.5C14 19.5 12 20 10.5 19.5" />
        </svg>
      )
    case 'aquarius':
      return (
        <svg {...props}>
          <path d="M3.5 9.5L6.5 6.5L9.5 9.5L12.5 6.5L15.5 9.5L18.5 6.5L21 9" />
          <path d="M3.5 16L6.5 13L9.5 16L12.5 13L15.5 16L18.5 13L21 15.5" />
        </svg>
      )
    case 'pisces':
    default:
      return (
        <svg {...props}>
          <path d="M6 4.5C9.5 8.5 9.5 15.5 6 19.5" />
          <path d="M18 4.5C14.5 8.5 14.5 15.5 18 19.5" />
          <path d="M4.5 12H19.5" />
        </svg>
      )
  }
}

export function BrandEmblem({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke="#D5A642" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="32" cy="32" r="24" stroke="#F28C28" strokeWidth="1.2" opacity="0.65" />

      <g stroke="#F28C28" strokeWidth="2" strokeLinecap="round">
        <line x1="32" y1="5" x2="32" y2="11" />
        <line x1="32" y1="53" x2="32" y2="59" />
        <line x1="5" y1="32" x2="11" y2="32" />
        <line x1="53" y1="32" x2="59" y2="32" />
        <line x1="12.9" y1="12.9" x2="17.2" y2="17.2" />
        <line x1="46.8" y1="46.8" x2="51.1" y2="51.1" />
        <line x1="51.1" y1="12.9" x2="46.8" y2="17.2" />
        <line x1="17.2" y1="46.8" x2="12.9" y2="51.1" />
      </g>

      <path
        d="M32 16C26 22 24 28 24 33C24 37.5 27.5 41 32 41C36.5 41 40 37.5 40 33C40 28 38 22 32 16Z"
        fill="#B83232"
        fillOpacity="0.14"
        stroke="#B83232"
        strokeWidth="1.8"
      />
      <path
        d="M24 35C18.5 34.5 15 30 14 25C19 25.5 23 28.5 25 32.5"
        stroke="#F28C28"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 35C45.5 34.5 49 30 50 25C45 25.5 41 28.5 39 32.5"
        stroke="#F28C28"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="32" cy="31" r="5" fill="#F28C28" />
      <circle cx="32" cy="31" r="2.2" fill="#FFF8EF" />
    </svg>
  )
}

export function SunIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  )
}

export function ZodiacWheel({ className = 'w-full max-w-md' }) {
  const sectors = Array.from({ length: 12 }, (_, idx) => idx * 30)

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div
        className="absolute inset-6 rounded-full bg-gradient-to-br from-saffron/20 via-gold/15 to-crimson/10 blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 400 400"
        className="relative h-auto w-full drop-shadow-sm animate-zodiac-spin"
        role="img"
        aria-label="Celestial sun and zodiac wheel"
      >
        <circle cx="200" cy="200" r="186" fill="#FFFFFF" fillOpacity="0.6" stroke="#D5A642" strokeWidth="1.5" />
        <circle cx="200" cy="200" r="174" fill="none" stroke="#B83232" strokeWidth="1" strokeOpacity="0.4" />
        <circle cx="200" cy="200" r="134" fill="#FFF8EF" fillOpacity="0.85" stroke="#D5A642" strokeWidth="1.5" />
        <circle cx="200" cy="200" r="82" fill="#FFFFFF" stroke="#F28C28" strokeWidth="1.2" strokeOpacity="0.65" />

        {sectors.map((deg, index) => {
          const rad = ((deg - 90) * Math.PI) / 180
          const midRad = ((deg + 15 - 90) * Math.PI) / 180
          const x1 = 200 + 82 * Math.cos(rad)
          const y1 = 200 + 82 * Math.sin(rad)
          const x2 = 200 + 174 * Math.cos(rad)
          const y2 = 200 + 174 * Math.sin(rad)
          const tx = 200 + 154 * Math.cos(midRad)
          const ty = 200 + 154 * Math.sin(midRad)

          return (
            <g key={deg}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#D5A642"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
              <circle
                cx={tx}
                cy={ty}
                r="4"
                fill={index % 2 === 0 ? '#B83232' : '#F28C28'}
                fillOpacity="0.75"
              />
            </g>
          )
        })}

        <polygon
          points="200,124 276,200 200,276 124,200"
          fill="none"
          stroke="#B83232"
          strokeWidth="1.1"
          strokeOpacity="0.45"
        />
        <rect
          x="146"
          y="146"
          width="108"
          height="108"
          fill="none"
          stroke="#D5A642"
          strokeWidth="1"
          strokeOpacity="0.55"
        />

        <circle cx="200" cy="200" r="30" fill="#F28C28" fillOpacity="0.16" />
        <circle cx="200" cy="200" r="18" fill="#F28C28" />
        <circle cx="200" cy="200" r="8" fill="#FFF8EF" />
      </svg>
    </div>
  )
}

export function ZodiacGrid() {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {ZODIAC_DATA.map((item) => (
        <div
          key={item.id}
          className="group glass-card-bright rounded-2xl px-4 py-4 text-center transition-all duration-300 hover:-translate-y-1"
        >
          <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-ivory text-ruby transition-colors group-hover:bg-saffron group-hover:text-white">
            <ZodiacGlyph id={item.id} className="h-5 w-5" />
          </div>
          <p className="font-serif text-lg font-bold leading-tight text-ruby">
            {item.name}
          </p>
          <p className="text-xs text-ink-muted">{item.sanskrit}</p>
        </div>
      ))}
    </div>
  )
}
