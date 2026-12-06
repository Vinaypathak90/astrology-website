import { Link } from 'react-router-dom'
import BlogSection from '../components/BlogSection'
import { ZodiacWheel } from '../components/CelestialMotifs'
import HeroSlider from '../components/HeroSlider'
import Reveal from '../components/Reveal'
import TestimonialsMarquee from '../components/TestimonialsMarquee'
import ZodiacShowcase from '../components/ZodiacShowcase'
import { PAGE_MEDIA, SACRED_PATHS } from '../data/siteContent'

function DoubleDiamondOrnament() {
  return (
    <div className="mb-2.5 flex items-center justify-center gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rotate-45 border border-gold bg-ivory" />
      <span className="h-3 w-3 rotate-45 bg-saffron" />
      <span className="h-2.5 w-2.5 rotate-45 border border-gold bg-ivory" />
    </div>
  )
}

function InterlockingDiamondsIcon() {
  return (
    <svg
      viewBox="0 0 48 28"
      fill="none"
      className="h-6 w-11 text-saffron"
      aria-hidden="true"
    >
      <rect
        x="15"
        y="4"
        width="14"
        height="14"
        transform="rotate(45 15 4)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="27"
        y="4"
        width="14"
        height="14"
        transform="rotate(45 27 4)"
        stroke="#D5A642"
        strokeWidth="2"
      />
    </svg>
  )
}

export default function HomePage() {
  return (
    <div className="bg-alabaster">
      {/* TrekToShikhar-Inspired Full-Screen Ken Burns Hero Slider */}
      <HeroSlider />

      {/* Section 2: Three Sacred Paths — Compact Spacing & Stylish Full-Bleed Frosted Glass Cards */}
      <section
        id="sacred-paths"
        className="relative overflow-hidden border-b border-gold/25 bg-gradient-to-b from-ivory via-alabaster to-surface py-12 sm:py-16"
      >
        {/* Warm Ambient Glow Orbs */}
        <div
          className="pointer-events-none absolute -top-20 -left-20 h-80 w-80 rounded-full bg-saffron/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-[-5rem] h-80 w-80 rounded-full bg-gold/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <DoubleDiamondOrnament />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
                Sacred Offerings
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-ruby sm:text-4xl lg:text-5xl">
                Guidance for Mind, Soul &amp; Destiny
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                Classical Vedic Kundali, intuitive Tarot spreads, and serene Reiki
                energy healing crafted around your unique path.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
            {SACRED_PATHS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 100}>
                <article className="group relative flex h-[430px] flex-col justify-between overflow-hidden rounded-3xl border border-gold/45 bg-neutral-900 shadow-[0_18px_40px_-14px_rgba(122,18,25,0.22)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-saffron hover:shadow-[0_26px_52px_-12px_rgba(242,140,40,0.35)]">
                  {/* Full-Bleed Background Image with Smooth Zoom + Tilt */}
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-[0.75deg]"
                  />

                  {/* Subtle Contrast Gradient + Diagonal Glass Sheen */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25 transition-opacity duration-500 group-hover:opacity-90"
                    aria-hidden="true"
                  />
                  <div
                    className="glass-sheen pointer-events-none absolute inset-0 z-10"
                    aria-hidden="true"
                  />

                  {/* Top Row: Frosted Category Pill + Editorial Index Badge */}
                  <div className="relative z-20 flex items-center justify-between p-4">
                    <span className="rounded-full border border-white/50 bg-surface/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-ruby backdrop-blur-md shadow-sm transition-transform duration-300 group-hover:scale-105">
                      {item.eyebrow}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-glow/55 bg-black/35 font-display text-xs font-bold tracking-wider text-amber-glow backdrop-blur-md">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Floating Frosted Glass Content Card over the Image */}
                  <div className="glass-card-bright relative z-20 m-3.5 rounded-2xl p-5 shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-all duration-400 group-hover:-translate-y-1">
                    <h3 className="font-serif text-2xl font-bold text-ruby transition-colors duration-300 group-hover:text-saffron-hover">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-gold/25 pt-3.5">
                      <Link
                        to={item.to}
                        className="group/btn inline-flex w-full items-center justify-between rounded-xl bg-gradient-to-r from-ruby to-[#B83232] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm transition-all duration-300 hover:from-saffron hover:to-[#E67317] hover:shadow-[0_8px_20px_-4px_rgba(242,140,40,0.55)] active:scale-95"
                      >
                        <span>{item.cta}</span>
                        <span
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-sm transition-transform duration-300 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        >
                          &rarr;
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Full-Width Editorial 50/50 Split Showcase */}
      <section className="relative w-full overflow-hidden border-b border-gold/30 bg-ivory">
        <div className="grid min-h-[580px] w-full grid-cols-1 lg:min-h-[640px] lg:grid-cols-2">
          {/* Left 50%: Full-Bleed Real Person Portrait + Frosted Credential Card */}
          <div className="group relative min-h-[420px] overflow-hidden bg-ivory-deep lg:min-h-full">
            <img
              src={PAGE_MEDIA.consultationSplitUrl}
              alt="Spiritual guide in peaceful meditation during a consultation"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="glass-sheen pointer-events-none absolute inset-0 z-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
              aria-hidden="true"
            />

            {/* Floating Frosted Glass Badge */}
            <div className="absolute bottom-6 left-6 right-6 z-20 sm:right-auto sm:max-w-sm">
              <div className="glass-card-bright rounded-2xl px-5 py-3.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-saffron">
                  Divya Drishti Sanctuary
                </p>
                <p className="mt-0.5 font-serif text-lg font-bold text-ruby">
                  1-on-1 Intuitive &amp; Vedic Counsel
                </p>
              </div>
            </div>
          </div>

          {/* Right 50%: Rich Layered Celestial Editorial Panel */}
          <div className="relative flex items-center overflow-hidden bg-gradient-to-br from-ivory via-alabaster to-ivory-deep px-6 py-14 sm:px-12 lg:px-16 xl:px-20">
            {/* Soft Ambient Glow Orbs + Subtle Zodiac Watermark */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-saffron/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 opacity-[0.07]"
              aria-hidden="true"
            >
              <ZodiacWheel className="w-[420px]" />
            </div>

            <Reveal className="relative z-10 mx-auto max-w-xl lg:mx-0">
              <div className="flex items-center gap-3">
                <InterlockingDiamondsIcon />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-saffron">
                  Personal Consultation
                </span>
              </div>

              <h2 className="mt-4 font-serif text-4xl font-bold leading-[1.08] text-ruby sm:text-5xl">
                Your Tarot &amp;
                <br />
                Cosmic Reading?
              </h2>

              <blockquote className="mt-6 rounded-r-2xl border-l-4 border-saffron bg-surface/75 px-5 py-4 font-serif text-lg font-bold italic leading-snug text-ink backdrop-blur-md shadow-xs sm:text-xl">
                &laquo;Behold the deeper wisdom of your stars and cards! These readings
                are crafted to guide you.&raquo;
              </blockquote>

              <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                Here at <span className="font-semibold text-ruby">Divya</span>{' '}
                <span className="font-semibold text-saffron">Drishti</span>, our focus
                is helping seekers like you find clarity in love, make grounded career
                choices, and restore emotional harmony through authentic Vedic Astrology,
                Tarot guidance, and Reiki healing.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-ruby">
                <span className="rounded-full border border-gold/50 bg-surface/80 px-3.5 py-1.5 backdrop-blur-sm">
                  ✦ 100% Confidential
                </span>
                <span className="rounded-full border border-gold/50 bg-surface/80 px-3.5 py-1.5 backdrop-blur-sm">
                  ✦ Personalized Remedies
                </span>
                <span className="rounded-full border border-gold/50 bg-surface/80 px-3.5 py-1.5 backdrop-blur-sm">
                  ✦ Live Online Sessions
                </span>
              </div>

              <div className="mt-8">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-saffron to-ruby px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_12px_28px_-6px_rgba(158,27,36,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:from-neutral-950 hover:to-neutral-900 hover:text-amber-glow hover:shadow-[0_16px_32px_-6px_rgba(242,140,40,0.5)] active:scale-95"
                >
                  <span>Schedule Your Session</span>
                  <span
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 4: Right-to-Left Infinite Testimonials Marquee */}
      <TestimonialsMarquee />

      {/* Section 5: Interactive Celestial Signs & Rashis Showcase */}
      <ZodiacShowcase />

      {/* Section 6: Vedic, Tarot & Reiki Editorial Blog Section */}
      <BlogSection />

      {/* Section 7: Bright Call-To-Action Banner */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="glass-card-bright rounded-3xl p-8 text-center sm:p-12">
              <DoubleDiamondOrnament />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
                Begin Your Journey
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-ruby sm:text-4xl">
                Ready for Clarity, Healing &amp; Guidance?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Reach out to book a Vedic Astrology consultation, Tarot Card reading,
                or Reiki Healing session tailored to your personal journey.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-saffron px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-neutral-950 hover:text-amber-glow hover:shadow-xl active:scale-95"
                >
                  <span>Contact Us Today</span>
                  <span
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </Link>
                <Link
                  to="/reiki"
                  className="inline-flex items-center justify-center rounded-xl border border-gold bg-surface px-7 py-3.5 text-sm font-bold tracking-wide text-ruby shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-ruby hover:bg-ruby hover:text-white hover:shadow-lg active:scale-95"
                >
                  Explore Reiki Healing
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
