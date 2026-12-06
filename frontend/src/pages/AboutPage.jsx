import { Link } from 'react-router-dom'
import { SunIcon, ZodiacWheel } from '../components/CelestialMotifs'
import { PAGE_MEDIA } from '../data/siteContent'

const PILLARS = [
  {
    title: 'Classical Jyotish Lineage',
    description:
      'Grounded in traditional Parashari principles, Nakshatra insights, and planetary Dasha cycles.',
  },
  {
    title: 'Compassionate Counsel',
    description:
      'Guidance shared without fear or superstition—focused on clarity, timing, and inner strength.',
  },
  {
    title: 'Holistic Integration',
    description:
      'Combining Vedic Astrology, Tarot Card reflection, and Reiki energy healing when helpful.',
  },
]

export default function AboutPage() {
  return (
    <div className="bg-alabaster pt-20">
      <section className="border-b border-gold/30 bg-gradient-to-b from-ivory to-surface py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ruby">
              <SunIcon className="h-4 w-4 text-saffron" />
              <span>About Us</span>
            </div>
            <h1 className="font-serif text-4xl font-bold text-ruby sm:text-5xl">
              Guiding Seekers Through Light &amp; Wisdom
            </h1>
            <p className="text-base leading-relaxed text-ink-muted">
              <span className="font-semibold text-ruby">Divya</span>{' '}
              <span className="font-semibold text-saffron">Drishti</span> was founded
              to offer calm, authentic spiritual guidance in a warm and welcoming space.
              Through Vedic birth chart analysis, Tarot Card readings, and Reiki healing,
              we help you understand life&apos;s seasons with clarity and confidence.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-saffron px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-neutral-950 hover:text-amber-glow hover:shadow-xl active:scale-95"
              >
                <span>Book a Consultation</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-gold/50 bg-surface p-4 shadow-sm">
              <img
                src={PAGE_MEDIA.aboutHeroUrl}
                alt="Vedic astrology chart with zodiac symbols"
                className="h-80 w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gold/25 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-ruby sm:text-4xl">
              Our Guiding Philosophy
            </h2>
            <p className="mt-3 text-sm text-ink-muted sm:text-base">
              Every chart and reading is treated with utmost confidentiality, care, and respect.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-gold/40 bg-ivory/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-saffron hover:shadow-md"
              >
                <h3 className="font-serif text-2xl font-bold text-ruby">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
          <ZodiacWheel className="w-56" />
          <h2 className="mt-6 font-serif text-3xl font-bold text-ruby">
            Ready to Explore Your Birth Chart?
          </h2>
          <Link
            to="/contact"
            className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-saffron px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-neutral-950 hover:text-amber-glow hover:shadow-xl active:scale-95"
          >
            <span>Connect With Us</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>
      </section>
    </div>
  )
}
