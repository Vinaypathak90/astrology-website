import { Link } from 'react-router-dom'
import { SunIcon } from '../components/CelestialMotifs'
import { PAGE_MEDIA } from '../data/siteContent'

const TAROT_SPREADS = [
  {
    name: 'Love & Relationship Spread',
    duration: '30 Minutes',
    description:
      'Gain emotional clarity around partnerships, communication dynamics, and heart-centered decisions.',
  },
  {
    name: 'Career & Crossroads Reading',
    duration: '45 Minutes',
    description:
      'Explore upcoming opportunities, blocks, and aligned next steps in your work or creative path.',
  },
  {
    name: 'Full 12-Month Solar Forecast',
    duration: '60 Minutes',
    description:
      'A comprehensive year-ahead Tarot spread highlighting key themes, lessons, and favorable windows.',
  },
]

export default function TarotPage() {
  return (
    <div className="bg-alabaster pt-20">
      <section className="border-b border-gold/30 bg-gradient-to-b from-ivory to-surface py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ruby">
              <SunIcon className="h-4 w-4 text-saffron" />
              <span>Tarot Card Readings</span>
            </div>
            <h1 className="font-serif text-4xl font-bold text-ruby sm:text-5xl">
              Intuitive Tarot Guidance for Clear Decisions
            </h1>
            <p className="text-base leading-relaxed text-ink-muted">
              Tarot cards act as a gentle mirror to your intuition and current energies.
              Our bright, grounded readings help uncover hidden patterns and offer calm,
              actionable perspectives on your most pressing questions.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-saffron px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-neutral-950 hover:text-amber-glow hover:shadow-xl active:scale-95"
              >
                <span>Book a Tarot Session</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-gold/50 bg-surface p-4 shadow-sm">
              <img
                src={PAGE_MEDIA.tarotHeroUrl}
                alt="Tarot cards arranged with crystals and dried botanicals"
                className="h-80 w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
              Card Spreads
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ruby sm:text-4xl">
              Tarot Reading Offerings
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {TAROT_SPREADS.map((spread) => (
              <div
                key={spread.name}
                className="flex flex-col justify-between rounded-2xl border border-gold/45 bg-ivory/65 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-saffron hover:shadow-lg"
              >
                <div>
                  <span className="inline-block rounded-full border border-gold/50 bg-surface px-3 py-1 text-xs font-semibold text-saffron">
                    {spread.duration}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-ruby">
                    {spread.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {spread.description}
                  </p>
                </div>

                <Link
                  to="/contact"
                  className="group mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-saffron/40 bg-surface px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ruby transition-all duration-300 hover:-translate-y-0.5 hover:border-saffron hover:bg-saffron hover:text-white hover:shadow-md active:scale-95"
                >
                  <span>Schedule Reading</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
