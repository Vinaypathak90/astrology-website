import { Link } from 'react-router-dom'
import Logo from './Logo'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/tarot', label: 'Tarot Card' },
  { to: '/reiki', label: 'Reiki Healing' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Footer() {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="border-t border-gold/30 bg-gradient-to-b from-[#23080F] to-[#130408] text-[#F5E8DC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-sm space-y-3">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-[#E2C8BC]/85">
              Bright, compassionate Vedic astrology, intuitive Tarot Card guidance,
              and serene Reiki energy healing for mind, soul, and cosmic alignment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2C8BC]">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition-all duration-200 hover:-translate-y-0.5 hover:text-amber-glow"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#D5BFB5] sm:flex-row">
          <p>&copy; {CURRENT_YEAR} Divya Drishti. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span className="font-medium text-amber-glow/90">
              ☀ Guided by Vedic Wisdom &amp; Healing Light
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-glow/40 bg-white/10 font-bold text-amber-glow shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-saffron hover:bg-saffron hover:text-white hover:shadow-md active:scale-95 cursor-pointer"
            >
              &uarr;
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
