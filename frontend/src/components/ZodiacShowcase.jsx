import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ZODIAC_DATA } from '../data/siteContent'
import { SunIcon, ZodiacGlyph, ZodiacWheel } from './CelestialMotifs'
import Reveal from './Reveal'

const ELEMENTS = ['All', 'Fire', 'Earth', 'Air', 'Water']

export default function ZodiacShowcase() {
  const [selectedElement, setSelectedElement] = useState('All')
  const [activeId, setActiveId] = useState(ZODIAC_DATA[0].id)

  const filteredSigns =
    selectedElement === 'All'
      ? ZODIAC_DATA
      : ZODIAC_DATA.filter((sign) => sign.element === selectedElement)

  const activeSign =
    ZODIAC_DATA.find((sign) => sign.id === activeId) || ZODIAC_DATA[0]

  const handleElementChange = (element) => {
    setSelectedElement(element)
    if (element !== 'All') {
      const firstMatch = ZODIAC_DATA.find((s) => s.element === element)
      if (firstMatch) setActiveId(firstMatch.id)
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-gold/25 bg-gradient-to-b from-ivory via-alabaster to-surface py-14 sm:py-18">
      {/* Soft Ambient Orbs */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-saffron/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:items-end">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-surface/85 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-saffron backdrop-blur-sm">
                <SunIcon className="h-4 w-4" />
                <span>Jyotish Nakshatra &amp; Rashis</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold text-ruby sm:text-4xl lg:text-5xl">
                Celestial Signs &amp; Rashis
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink-muted sm:text-base">
                Select any of the twelve Rashis to explore its ruling planet, Vedic
                element, and personal cosmic signature.
              </p>
            </div>

            {/* Frosted Element Filter Pills */}
            <div
              className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-gold/40 bg-surface/75 p-1.5 backdrop-blur-md shadow-xs"
              role="tablist"
              aria-label="Filter zodiac signs by element"
            >
              {ELEMENTS.map((el) => {
                const isSelected = selectedElement === el
                return (
                  <button
                    key={el}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleElementChange(el)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-saffron to-ruby text-white shadow-sm'
                        : 'text-ink-muted hover:bg-ivory hover:text-ruby'
                    }`}
                  >
                    {el}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Bento Showcase: 12-Sign Frosted Matrix + Live Spotlight Panel */}
        <div className="mt-9 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* Left: Interactive Glass Zodiac Cards */}
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:col-span-7">
            {filteredSigns.map((sign) => {
              const isActive = sign.id === activeSign.id
              return (
                <button
                  key={sign.id}
                  type="button"
                  onClick={() => setActiveId(sign.id)}
                  onMouseEnter={() => setActiveId(sign.id)}
                  className={`group relative flex flex-col items-center rounded-2xl p-4 text-center transition-all duration-300 cursor-pointer ${
                    isActive
                      ? '-translate-y-1 border border-saffron bg-gradient-to-br from-surface via-ivory to-ivory-deep shadow-[0_14px_30px_-8px_rgba(242,140,40,0.35)] ring-1 ring-saffron/40'
                      : 'glass-card-bright hover:-translate-y-1'
                  }`}
                >
                  <div
                    className={`mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-br from-saffron to-ruby text-white shadow-md scale-105'
                        : 'border border-gold/45 bg-ivory text-ruby group-hover:bg-saffron/15 group-hover:text-saffron group-hover:rotate-6'
                    }`}
                  >
                    <ZodiacGlyph id={sign.id} className="h-6 w-6" />
                  </div>

                  <p className="font-serif text-lg font-bold leading-tight text-ruby">
                    {sign.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-saffron">
                    {sign.sanskrit}
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-ink-muted">
                    {sign.dates}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Right: Live Selected Rashi Frosted Cosmic Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="glass-card-bright relative overflow-hidden rounded-3xl p-7 sm:p-8 shadow-[0_20px_50px_-15px_rgba(158,27,36,0.18)]">
              {/* Faint Spinning Zodiac Wheel Watermark */}
              <div
                className="pointer-events-none -right-20 -top-20 absolute opacity-[0.07]"
                aria-hidden="true"
              >
                <ZodiacWheel className="w-72" />
              </div>

              <div key={activeSign.id} className="animate-hero-slide-up relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron to-ruby text-white shadow-lg">
                      <ZodiacGlyph id={activeSign.id} className="h-8 w-8" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-saffron">
                        {activeSign.dates}
                      </span>
                      <h3 className="font-serif text-3xl font-bold text-ruby leading-tight">
                        {activeSign.name}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
                        {activeSign.sanskrit} Rashi
                      </p>
                    </div>
                  </div>
                </div>

                {/* Ruler & Element Badges */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-gold/40 bg-surface/80 p-3.5 backdrop-blur-sm">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                      Ruling Planet
                    </p>
                    <p className="mt-1 text-sm font-bold text-ruby">
                      {activeSign.ruler}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gold/40 bg-surface/80 p-3.5 backdrop-blur-sm">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                      Vedic Element
                    </p>
                    <p className="mt-1 text-sm font-bold text-ruby">
                      {activeSign.element} ({activeSign.sanskritElement})
                    </p>
                  </div>
                </div>

                {/* Trait Chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeSign.traits.map((trait) => (
                    <span
                      key={trait}
                      className="rounded-full border border-saffron/35 bg-ivory px-3.5 py-1 text-xs font-semibold text-ruby"
                    >
                      ✦ {trait}
                    </span>
                  ))}
                </div>

                {/* Cosmic Insight */}
                <p className="mt-5 border-l-2 border-saffron pl-4 text-sm leading-relaxed text-ink-muted">
                  {activeSign.insight}
                </p>

                {/* Direct CTA Button */}
                <div className="mt-7">
                  <Link
                    to="/contact"
                    className="group inline-flex w-full items-center justify-between rounded-xl bg-gradient-to-r from-saffron to-ruby px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:from-neutral-950 hover:to-neutral-900 hover:text-amber-glow hover:shadow-xl active:scale-95"
                  >
                    <span>Book {activeSign.name} Reading</span>
                    <span
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
