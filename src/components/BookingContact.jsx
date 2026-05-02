import { SITE, CTA } from '../content'
import BookButton from './BookButton'

function MapPlaceholder() {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-gradient-to-br from-[#E8E4DE] via-[#D8D4CC] to-[#C9C5BC]"
      role="img"
      aria-label="Map placeholder — replace with embedded map for production"
    >
      <div className="absolute inset-0 opacity-40">
        <div className="absolute left-[12%] top-[20%] h-[3px] w-[45%] rotate-12 rounded-full bg-white/80" />
        <div className="absolute left-[30%] top-[55%] h-[2px] w-[55%] -rotate-6 rounded-full bg-white/60" />
        <div className="absolute right-[18%] top-[35%] h-[2px] w-[28%] rotate-[105deg] rounded-full bg-white/50" />
      </div>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-full bg-nord-accent text-nord-cream shadow-lg ring-4 ring-white/90"
          aria-hidden="true"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
        </span>
        <span className="rounded bg-white/95 px-3 py-1 text-xs font-medium text-nord-charcoal shadow-sm">
          {SITE.name}
        </span>
      </div>
      <p className="absolute bottom-3 left-3 text-[10px] uppercase tracking-wider text-nord-muted/80">
        Map preview
      </p>
    </div>
  )
}

export default function BookingContact() {
  return (
    <section
      id="visit"
      className="border-b border-nord-sand bg-gradient-to-b from-nord-cream to-nord-sand/30 py-20 md:py-28"
      aria-labelledby="visit-heading"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="mb-10 md:mb-12">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-nord-accent">
            Visit us
          </p>
          <h2
            id="visit-heading"
            className="font-display text-3xl font-medium text-nord-charcoal md:text-5xl md:leading-tight"
          >
            {CTA.contactHeadline}
          </h2>
          <p className="mt-4 max-w-xl text-base font-medium text-nord-charcoal md:text-lg">
            {CTA.contactSub}
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
          <div className="flex flex-col gap-10">
            <div className="rounded-sm border border-nord-stone/40 bg-white/80 p-6 shadow-sm md:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-nord-accent">
                Online booking
              </p>
              <BookButton
                variant="charcoal"
                size="lg"
                className="mt-4 w-full sm:w-full"
              >
                {CTA.contactButton}
              </BookButton>
              <p className="mt-3 text-center text-xs text-nord-muted sm:text-left">
                Opens in a new tab · Instant confirmation when available
              </p>
            </div>

            <address className="not-italic space-y-8 text-nord-muted">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-nord-charcoal">
                  Call us
                </span>
                <a
                  href={SITE.phoneHref}
                  className="mt-2 flex items-center gap-3 text-2xl font-display font-medium tracking-tight text-nord-charcoal transition hover:text-nord-accent md:text-3xl"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-nord-accent/15 text-nord-accent"
                    aria-hidden="true"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </span>
                  {SITE.phone}
                </a>
                <p className="mt-2 text-sm">
                  Tap to dial · We answer Tue–Sun during service hours
                </p>
              </div>

              <div className="h-px bg-nord-stone/35" aria-hidden="true" />

              <p className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-nord-charcoal">
                  Address
                </span>
                <span className="text-base text-nord-charcoal">{SITE.addressLine}</span>
                <span>{SITE.cityLine}</span>
              </p>

              <p className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-nord-charcoal">
                  Email
                </span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="w-fit text-base font-medium text-nord-charcoal underline-offset-4 transition hover:text-nord-accent hover:underline"
                >
                  {SITE.email}
                </a>
              </p>
            </address>
          </div>
          <MapPlaceholder />
        </div>
      </div>
    </section>
  )
}
