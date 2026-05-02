import { TRUST } from '../content'

export default function TrustStrip() {
  return (
    <aside
      className="border-y border-nord-stone/40 bg-gradient-to-b from-nord-sand/90 to-nord-sand/70 py-10 md:py-12"
      aria-label="Why guests choose us"
    >
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <p className="font-display text-2xl font-medium leading-snug text-nord-charcoal md:text-3xl md:leading-snug">
          {TRUST.hookLine}
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-10 sm:gap-y-2">
          <p className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-nord-charcoal">
            <span className="text-amber-600" aria-hidden="true">
              ★★★★★
            </span>
            <span>
              {TRUST.googleLabel}{' '}
              <span className="tabular-nums text-nord-accent">
                ({TRUST.googleRating})
              </span>
            </span>
          </p>
          <span
            className="hidden h-5 w-px shrink-0 bg-nord-stone/50 sm:block"
            aria-hidden="true"
          />
          <p className="text-sm font-semibold uppercase tracking-wider text-nord-accent">
            {TRUST.localsLine}
          </p>
        </div>
        <blockquote className="mx-auto mt-8 max-w-lg border-t border-nord-stone/45 pt-8 font-display text-lg italic leading-relaxed text-nord-charcoal">
          “{TRUST.quote}”
          <cite className="mt-2 block text-center text-xs font-sans font-normal not-italic tracking-wide text-nord-muted">
            — {TRUST.quoteAttribution}
          </cite>
        </blockquote>
      </div>
    </aside>
  )
}
