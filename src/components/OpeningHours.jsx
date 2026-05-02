import { OPENING_HOURS } from '../content'

export default function OpeningHours() {
  return (
    <section
      id="hours"
      className="bg-nord-charcoal py-20 text-nord-cream md:py-28"
      aria-labelledby="hours-heading"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 md:gap-20 md:items-start">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-nord-accentSoft">
              Plan your visit
            </p>
            <h2
              id="hours-heading"
              className="font-display text-3xl font-medium md:text-4xl"
            >
              Opening hours
            </h2>
            <p className="mt-5 max-w-md text-nord-stone leading-relaxed">
              We welcome walk-ins when tables allow. For weekends and groups,
              booking ahead is kindest.
            </p>
          </div>
          <dl className="divide-y divide-nord-muted/25 border-t border-nord-muted/25">
            {OPENING_HOURS.map(({ day, hours }) => (
              <div
                key={day}
                className="flex justify-between gap-6 py-4 text-sm md:text-base"
              >
                <dt className="font-medium text-nord-sand">{day}</dt>
                <dd className="tabular-nums text-nord-stone">{hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
