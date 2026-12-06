import { TESTIMONIALS } from '../data/siteContent'
import Reveal from './Reveal'

function DoubleDiamondOrnament() {
  return (
    <div className="mb-2.5 flex items-center justify-center gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rotate-45 border border-amber-glow/80 bg-transparent" />
      <span className="h-3 w-3 rotate-45 bg-saffron" />
      <span className="h-2.5 w-2.5 rotate-45 border border-amber-glow/80 bg-transparent" />
    </div>
  )
}

export default function TestimonialsMarquee() {
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section
      aria-label="Client Testimonials"
      className="relative overflow-hidden border-b border-gold/30 bg-gradient-to-b from-[#23080F] via-[#17050A] to-[#23080F] py-14 sm:py-18"
    >
      {/* Warm Ambient Cosmic Glow Orbs */}
      <div
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-saffron/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-amber-glow/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <DoubleDiamondOrnament />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
              Client Reflections
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold text-amber-glow sm:text-4xl lg:text-5xl">
              Words From Seekers
            </h2>
            <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-amber-glow/35 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FFF4E4] backdrop-blur-md">
              <span className="tracking-wider text-amber-glow" aria-hidden="true">
                ★★★★★
              </span>
              <span>4.9 / 5 Rating &bull; 500+ Consultations</span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Full-Width Right-to-Left Infinite Marquee */}
      <div className="marquee-wrapper relative z-10 mt-10 w-full overflow-hidden py-3">
        {/* Smooth Left & Right Cosmic Edge Fade Masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 bg-gradient-to-r from-[#1A060C] to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 bg-gradient-to-l from-[#1A060C] to-transparent sm:w-28"
          aria-hidden="true"
        />

        <div className="animate-marquee-rtl flex gap-6 pr-6">
          {marqueeItems.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              aria-hidden={idx >= TESTIMONIALS.length}
              className="glass-card-cosmic group flex w-[320px] shrink-0 flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 sm:w-[390px] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-sm tracking-widest text-amber-glow"
                    aria-label="5 out of 5 stars"
                  >
                    ★★★★★
                  </span>
                  <span className="rounded-full border border-amber-glow/35 bg-white/10 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-glow backdrop-blur-sm">
                    {item.service}
                  </span>
                </div>

                <div className="mt-4">
                  <span className="font-serif text-4xl leading-none text-amber-glow/60">
                    &ldquo;
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[#F5E8DC]/90 sm:text-[15px]">
                    {item.quote}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-white/15 pt-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-saffron to-[#B83232] font-display text-sm font-bold text-white shadow-sm ring-1 ring-amber-glow/40">
                  {item.initials}
                </div>
                <div>
                  <p className="font-serif text-lg font-bold leading-tight text-amber-glow">
                    {item.name}
                  </p>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#E2C8BC]">
                    {item.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
