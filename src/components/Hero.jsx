import { SITE, CTA } from '../content'
import BookButton from './BookButton'

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[85vh] items-end overflow-hidden md:min-h-[90vh]"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=85"
          alt=""
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        {/* Base darken + stronger bottom gradient for readable type on bright screens */}
        <div
          className="absolute inset-0 bg-nord-charcoal/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-nord-charcoal/95 via-nord-charcoal/55 to-nord-charcoal/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-nord-charcoal/20 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 md:px-8 md:pb-24">
        <p className="mb-3 font-display text-lg italic text-nord-cream/95 md:text-xl [text-shadow:0_1px_18px_rgba(0,0,0,0.55)]">
          {SITE.tagline}
        </p>
        <h1
          id="hero-heading"
          className="font-display text-4xl font-medium leading-[1.1] tracking-tight text-nord-cream md:text-6xl lg:text-7xl [text-shadow:0_2px_28px_rgba(0,0,0,0.55)]"
        >
          {SITE.headline}
        </h1>
        <p className="mt-5 max-w-xl text-sm font-medium uppercase tracking-widest text-amber-100 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">
          {CTA.heroUrgency}
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          <BookButton variant="accent" size="lg" className="ring-2 ring-white/25">
            {CTA.heroPrimary}
          </BookButton>
          <a
            href="#menu"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-nord-cream/75 bg-transparent px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-nord-cream transition hover:border-nord-cream hover:bg-nord-cream/15 sm:px-10 sm:py-4"
          >
            View menu
          </a>
        </div>
      </div>
    </section>
  )
}
