import { Link } from 'react-router-dom'
import { BLOG_POSTS } from '../data/siteContent'
import Reveal from './Reveal'

function InterlockingDiamondsIcon() {
  return (
    <svg
      viewBox="0 0 48 28"
      fill="none"
      className="mx-auto mb-2.5 h-6 w-11 text-saffron"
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

function OrnateArrowRight({ className = 'h-3.5 w-6' }) {
  return (
    <svg
      viewBox="0 0 28 12"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 6H25M25 6L19.5 1.5M25 6L19.5 10.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="6" r="1.4" fill="currentColor" />
    </svg>
  )
}

export default function BlogSection() {
  return (
    <section
      id="journal"
      className="relative overflow-hidden border-b border-gold/25 bg-gradient-to-b from-surface via-alabaster to-ivory py-14 sm:py-18"
    >
      {/* Warm Ambient Orbs Behind Glass Rows */}
      <div
        className="pointer-events-none absolute top-10 -left-20 h-72 w-72 rounded-full bg-saffron/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 -right-20 h-72 w-72 rounded-full bg-gold/18 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <InterlockingDiamondsIcon />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
              Sacred Journal &amp; Insights
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold text-ruby sm:text-4xl lg:text-5xl">
              Vedic, Tarot &amp; Reiki Wisdom
            </h2>
            <p className="mt-2.5 text-sm text-ink-muted sm:text-base">
              Thoughtful reflections on planetary timing, intuitive Tarot spreads, and
              restorative Reiki energy healing.
            </p>
          </div>
        </Reveal>

        {/* Horizontal Editorial Blog Rows — Each Opens Its Full Reading Page */}
        <div className="mt-10 divide-y divide-gold/30 border-y border-gold/35">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 90}>
              <Link
                to={`/blog/${post.id}`}
                className="group relative flex flex-col gap-6 py-7 transition-all duration-300 hover:bg-surface/65 sm:px-4 md:flex-row md:items-center md:justify-between md:gap-8"
              >
                {/* Left: Crisp Thumbnail with Zoom + Glass Sheen */}
                <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-2xl border border-gold/40 bg-ivory-deep shadow-sm md:h-36 md:w-56">
                  <img
                    src={post.imageUrl}
                    alt={post.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div
                    className="glass-sheen pointer-events-none absolute inset-0"
                    aria-hidden="true"
                  />
                </div>

                {/* Center: Category, Date, Title & Excerpt */}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full border border-saffron/45 bg-ivory px-3 py-0.5 font-bold uppercase tracking-[0.14em] text-saffron">
                      {post.category}
                    </span>
                    <span className="font-medium text-ink-muted">
                      {post.date} &bull; {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold leading-snug text-ruby transition-colors duration-300 group-hover:text-saffron-hover sm:text-[1.7rem]">
                    {post.title}
                  </h3>

                  <p className="line-clamp-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </div>

                {/* Right: Rotated 45deg Diamond Arrow Action Button */}
                <div className="flex items-center justify-end md:pl-4">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 rotate-45 items-center justify-center rounded-sm border border-gold/75 bg-surface/90 text-ruby shadow-xs transition-all duration-300 group-hover:scale-110 group-hover:border-saffron group-hover:bg-saffron group-hover:text-white group-hover:shadow-md"
                  >
                    <span className="-rotate-45 flex items-center justify-center">
                      <OrnateArrowRight />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-saffron to-ruby px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:from-neutral-950 hover:to-neutral-900 hover:text-amber-glow hover:shadow-xl active:scale-95"
            >
              <span>Book Personal Guidance</span>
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
    </section>
  )
}
