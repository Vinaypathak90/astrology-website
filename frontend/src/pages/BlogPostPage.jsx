import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SunIcon, ZodiacWheel } from '../components/CelestialMotifs'
import Reveal from '../components/Reveal'
import { BLOG_POSTS } from '../data/siteContent'

export default function BlogPostPage() {
  const { id } = useParams()
  const [scrollProgress, setScrollProgress] = useState(0)

  const post = BLOG_POSTS.find((item) => item.id === id) || BLOG_POSTS[0]
  const relatedPosts = BLOG_POSTS.filter((item) => item.id !== post.id)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0
      setScrollProgress(progress)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [id])

  return (
    <article className="bg-alabaster">
      {/* Live Reading Progress Bar */}
      <div className="fixed top-20 left-0 right-0 z-40 h-1 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-saffron via-amber-glow to-ruby transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Full-Width Atmospheric Hero Header */}
      <header className="relative flex min-h-[460px] w-full items-end overflow-hidden bg-neutral-950 pt-28 pb-12 sm:min-h-[520px] sm:pb-16">
        <img
          src={post.imageUrl}
          alt={post.imageAlt}
          className="animate-ken-burns-pan absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/#journal"
            className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 hover:-translate-x-0.5 hover:bg-white hover:text-ruby"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
              &larr;
            </span>
            <span>Back to Journal</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full border border-amber-glow/55 bg-amber-400/20 px-3.5 py-1 font-bold uppercase tracking-[0.18em] text-amber-glow backdrop-blur-md">
              {post.category}
            </span>
            <span className="font-medium text-white/85">
              {post.date} &bull; {post.readTime}
            </span>
            <span className="text-white/75">&bull; By {post.author}</span>
          </div>

          <h1 className="mt-4 max-w-4xl font-serif text-3xl font-bold leading-[1.12] bg-gradient-to-b from-white via-[#FFF7E6] to-[#F3CF8A] bg-clip-text text-transparent drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-[3.5rem]">
            {post.title}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {post.excerpt}
          </p>
        </div>
      </header>

      {/* Main 2-Column Editorial Reading Body + Sticky Sidebar */}
      <section className="relative overflow-hidden py-12 sm:py-16">
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-saffron/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-10 -right-24 h-80 w-80 rounded-full bg-gold/18 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Article Body */}
          <div className="lg:col-span-8 space-y-8">
            <Reveal>
              <div className="glass-card-bright rounded-3xl p-7 sm:p-11">
                {/* Featured Quote Banner */}
                <blockquote className="mb-8 rounded-r-2xl border-l-4 border-saffron bg-ivory/90 px-6 py-4 font-serif text-xl italic leading-snug text-ruby shadow-2xs">
                  &ldquo;{post.quote}&rdquo;
                </blockquote>

                {/* Structured Article Sections with Drop-Cap on First Paragraph */}
                <div className="space-y-8">
                  {post.sections.map((section, idx) => (
                    <div key={section.heading} className="space-y-3">
                      <h2 className="font-serif text-2xl font-bold text-ruby sm:text-3xl">
                        {section.heading}
                      </h2>
                      <p
                        className={`text-base leading-[1.85] text-ink-muted ${
                          idx === 0
                            ? 'first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-ruby'
                            : ''
                        }`}
                      >
                        {section.body}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Bottom Consultation Callout inside Article */}
                <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-gold/45 bg-gradient-to-r from-ivory via-surface to-ivory-deep/60 p-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-saffron">
                      Personalized Guidance
                    </p>
                    <p className="mt-1 font-serif text-xl font-bold text-ruby">
                      Want clarity tailored to your life?
                    </p>
                  </div>
                  <Link
                    to={post.ctaTo}
                    className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-saffron to-ruby px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:from-neutral-950 hover:to-neutral-900 hover:text-amber-glow"
                  >
                    <span>{post.ctaLabel}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sticky Editorial Sidebar */}
          <aside className="space-y-6 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            {/* Key Takeaways Glass Card */}
            <Reveal delay={80}>
              <div className="glass-card-bright relative overflow-hidden rounded-3xl p-6">
                <div
                  className="pointer-events-none -right-14 -top-14 absolute opacity-[0.07]"
                  aria-hidden="true"
                >
                  <ZodiacWheel className="w-44" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-saffron">
                    <SunIcon className="h-4 w-4" />
                    <span>Key Takeaways</span>
                  </div>

                  <ul className="mt-4 space-y-3">
                    {post.takeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                      >
                        <span className="mt-1 text-xs text-saffron">✦</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Related Articles ("Continue Reading") */}
            <Reveal delay={140}>
              <div className="glass-card-bright rounded-3xl p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-saffron">
                  Continue Reading
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ruby">
                  More Sacred Insights
                </h3>

                <div className="mt-5 space-y-4">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/blog/${rel.id}`}
                      className="group flex items-center gap-3.5 rounded-2xl border border-gold/35 bg-surface/80 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-saffron hover:shadow-md"
                    >
                      <img
                        src={rel.imageUrl}
                        alt={rel.imageAlt}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-saffron">
                          {rel.category}
                        </span>
                        <p className="line-clamp-2 font-serif text-base font-bold leading-snug text-ruby group-hover:text-saffron-hover">
                          {rel.title}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </article>
  )
}
