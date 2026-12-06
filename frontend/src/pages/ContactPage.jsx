import { useState } from 'react'
import { SunIcon } from '../components/CelestialMotifs'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-alabaster pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-surface text-saffron">
            <SunIcon className="h-6 w-6" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
            Contact Us
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-ruby sm:text-5xl">
            Request Guidance or Send an Inquiry
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Share your preferred service—Vedic Astrology, Tarot Card Reading, or
            Reiki Healing—along with your concern, and we will follow up shortly.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-gold/45 bg-surface p-8 shadow-sm sm:p-10">
          {submitted ? (
            <div className="space-y-4 py-8 text-center">
              <h2 className="font-serif text-3xl font-bold text-ruby">
                Thank You for Reaching Out
              </h2>
              <p className="mx-auto max-w-md text-sm text-ink-muted">
                Your inquiry preview was captured on the frontend. Once the backend API
                is connected, submissions will be saved directly to Supabase.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="rounded-xl bg-saffron px-6 py-3 text-sm font-bold tracking-wide text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-neutral-950 hover:text-amber-glow hover:shadow-xl active:scale-95 cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-ruby"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-gold/50 bg-ivory/50 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-saffron focus:bg-surface focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-ruby"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-gold/50 bg-ivory/50 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-saffron focus:bg-surface focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-ruby"
                >
                  Guidance Area
                </label>
                <select
                  id="service"
                  defaultValue="vedic"
                  className="mt-2 w-full rounded-xl border border-gold/50 bg-ivory/50 px-4 py-3 text-sm text-ink transition-colors focus:border-saffron focus:bg-surface focus:outline-none"
                >
                  <option value="vedic">Vedic Astrology Consultation</option>
                  <option value="tarot">Tarot Card Reading</option>
                  <option value="reiki">Reiki Healing Session</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="concern"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-ruby"
                >
                  Your Concern or Message
                </label>
                <textarea
                  id="concern"
                  rows={4}
                  required
                  placeholder="Share your question, birth details (if requesting Vedic consultation), or preferred timing..."
                  className="mt-2 w-full rounded-xl border border-gold/50 bg-ivory/50 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-saffron focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-saffron px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-neutral-950 hover:text-amber-glow hover:shadow-xl active:scale-95 sm:w-auto cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
