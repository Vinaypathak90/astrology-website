import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../context/themeStore'
import Logo from './Logo'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/tarot', label: 'Tarot Card' },
  { to: '/reiki', label: 'Reiki Healing' },
  { to: '/contact', label: 'Contact Us' },
]

function ThemeToggleButton({ theme, onToggle }) {
  const isCosmic = theme === 'cosmic'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isCosmic ? 'Bright' : 'Cosmic'} theme`}
      title={`Switch to ${isCosmic ? 'Bright Ivory' : 'Cosmic Dark'} theme`}
      className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/15 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-glow/70 hover:bg-white/25 hover:text-amber-glow cursor-pointer"
    >
      <span aria-hidden="true">{isCosmic ? '☀' : '☾'}</span>
      <span className="hidden xl:inline">{isCosmic ? 'Bright' : 'Cosmic'}</span>
    </button>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`glass-ribbon-royal fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2 sm:py-2.5' : 'py-3 sm:py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo variant="light" />

        <nav
          className="hidden lg:flex items-center gap-2"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `nav-link-hover rounded-xl px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-white/20 text-white backdrop-blur-md shadow-xs ring-1 ring-white/25'
                    : 'text-white/90 hover:-translate-y-0.5 hover:bg-white/15 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggleButton theme={theme} onToggle={toggleTheme} />
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-xl border border-white/80 bg-white px-5 py-2.5 text-sm font-bold text-[#9E1B24] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-amber-glow/60 hover:bg-neutral-950 hover:text-amber-glow hover:shadow-xl active:scale-95"
          >
            <span>Book Session</span>
            <span
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggleButton theme={theme} onToggle={toggleTheme} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-white/35 bg-white/15 p-2.5 text-white backdrop-blur-md transition-colors hover:bg-white/25"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mt-2 border-t border-white/20 bg-[#1B0910]/95 px-4 py-5 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-white/20 text-amber-glow border border-white/25'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-xl bg-white px-4 py-3 text-center text-sm font-bold text-[#9E1B24] shadow-md transition-all hover:bg-neutral-950 hover:text-amber-glow"
            >
              Book Session
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
