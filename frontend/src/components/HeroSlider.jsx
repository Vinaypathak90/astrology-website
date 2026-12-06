import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { HERO_SLIDES } from '../data/siteContent'

const SLIDE_DURATION_MS = 4500

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0)

  const totalSlides = HERO_SLIDES.length

  useEffect(() => {
    if (totalSlides <= 1) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides)
    }, SLIDE_DURATION_MS)
    return () => clearInterval(timer)
  }, [totalSlides, activeIndex])

  const activeSlide = HERO_SLIDES[activeIndex]

  return (
    <section
      className="relative flex h-screen min-h-[640px] max-h-[920px] w-full flex-col justify-between overflow-hidden bg-neutral-950 pt-20"
      aria-label="Featured spiritual guidance slides"
    >
      {/* Full-bleed Crisp Slide Images with Continuous Ken Burns Zoom + Smooth Crossfade */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeIndex
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-900 ease-in-out ${
              isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
            }`}
            aria-hidden={!isActive}
          >
            <img
              key={isActive ? `${slide.id}-active-${activeIndex}` : slide.id}
              src={slide.imageUrl}
              alt={slide.imageAlt}
              className={`h-full w-full object-cover object-center ${
                isActive ? 'animate-ken-burns-pan' : 'scale-100'
              }`}
            />
          </div>
        )
      })}

      {/* 3-Layer Contrast Scrims — keeps photos sharp while elevating text readability */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(16, 10, 12, 0.28) 0%, rgba(16, 10, 12, 0.56) 72%, rgba(16, 10, 12, 0.78) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black/55 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
        aria-hidden="true"
      />

      {/* Centered Staggered Animated Hero Copy & Luminous Gradient Typography */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 text-center sm:px-8">
        <div key={`${activeSlide.id}-${activeIndex}`} className="space-y-6">
          {/* Frosted Gold-Trimmed Pill Badge */}
          <div
            className="animate-hero-badge inline-flex items-center gap-2.5 rounded-full border border-amber-glow/55 bg-black/35 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#FFE29A] backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.3)]"
            style={{ animationDelay: '0ms' }}
          >
            <span className="h-2 w-2 rounded-full bg-saffron shadow-[0_0_8px_#F28C28] animate-pulse" />
            <span>{activeSlide.tag}</span>
          </div>

          {/* 2-Line Gradient Display + Molten Gold Script Headline */}
          <h1 className="flex flex-col items-center justify-center gap-1.5 leading-none">
            <span
              className="animate-hero-slide-up font-display bg-gradient-to-b from-white via-[#FFF6E5] to-[#F3CF8A] bg-clip-text px-2 text-4xl font-extrabold uppercase tracking-[0.06em] text-transparent drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)] sm:text-6xl lg:text-[4.65rem]"
              style={{ animationDelay: '90ms' }}
            >
              {activeSlide.titleMain}
            </span>
            <span
              className="animate-hero-slide-up font-brush -rotate-1 bg-gradient-to-r from-[#FFE394] via-[#FFB347] to-[#FF8A3D] bg-clip-text px-4 py-1 text-4xl text-transparent drop-shadow-[0_6px_22px_rgba(242,140,40,0.45)] sm:text-6xl lg:text-[4.5rem]"
              style={{ animationDelay: '190ms' }}
            >
              {activeSlide.titleAccent}
            </span>
          </h1>

          {/* Warm Champagne Subtitle */}
          <p
            className="animate-hero-slide-up mx-auto max-w-2xl text-sm font-normal leading-relaxed tracking-wide text-[#FBF2E3]/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] sm:text-lg"
            style={{ animationDelay: '280ms' }}
          >
            {activeSlide.subtitle}
          </p>

          {/* Dual Centered CTA Buttons with Crisp Hover Transitions */}
          <div
            className="animate-hero-slide-up flex flex-wrap items-center justify-center gap-4 pt-2"
            style={{ animationDelay: '370ms' }}
          >
            <Link
              to={activeSlide.primaryCta.to}
              className="group inline-flex items-center gap-2.5 rounded-xl border border-saffron bg-gradient-to-r from-saffron to-[#E67317] px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-[0_10px_25px_-5px_rgba(242,140,40,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-amber-glow/70 hover:from-neutral-950 hover:to-neutral-900 hover:text-amber-glow hover:shadow-[0_14px_30px_-6px_rgba(255,209,102,0.45)] active:scale-95"
            >
              <span>{activeSlide.primaryCta.label}</span>
              <span
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </Link>

            <Link
              to={activeSlide.secondaryCta.to}
              className="inline-flex items-center justify-center rounded-xl border border-white/80 bg-white/95 px-7 py-3.5 text-sm font-bold tracking-wide text-ruby shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-amber-glow/70 hover:bg-ruby hover:text-white hover:shadow-xl active:scale-95"
            >
              {activeSlide.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Frosted Indicator Strip with Animated Active Slide Progress */}
      <div className="relative z-20 border-t border-white/15 bg-neutral-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-[#FBF2E3]">
            <span className="h-2 w-2 rounded-full bg-amber-glow" />
            <span>{activeSlide.badgeLabel}</span>
          </div>

          <div
            className="mx-auto flex items-center gap-2.5 sm:mx-0"
            role="tablist"
            aria-label="Slide selector"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${index + 1}: ${slide.tag}`}
                  onClick={() => setActiveIndex(index)}
                  className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-11 bg-white/25 shadow-[0_0_12px_rgba(255,209,102,0.5)]'
                      : 'w-2.5 bg-white/40 hover:bg-white/80'
                  }`}
                >
                  {isActive && (
                    <span
                      key={`progress-${activeIndex}`}
                      className="animate-slide-progress absolute inset-0 rounded-full bg-gradient-to-r from-amber-glow to-saffron"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs font-medium tracking-wide text-[#FBF2E3]/85">
            <span className="text-amber-glow">✦</span>
            <span>Vedic Astrology &bull; Tarot &bull; Reiki</span>
          </div>
        </div>
      </div>
    </section>
  )
}
