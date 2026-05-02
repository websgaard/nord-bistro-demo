import { SITE, ABOUT } from '../content'

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-nord-sand bg-nord-cream py-20 md:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-8">
        <div className="md:col-span-5">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-nord-accent">
            Our story
          </p>
          <h2
            id="about-heading"
            className="font-display text-3xl font-medium leading-snug text-nord-charcoal md:text-4xl lg:text-[2.75rem]"
          >
            Local roots. Calm hospitality.
          </h2>
        </div>
        <div className="space-y-6 md:col-span-7">
          {ABOUT.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-lg leading-relaxed text-nord-muted md:text-xl md:leading-relaxed"
            >
              {p}
            </p>
          ))}
          <p className="pt-2 font-display text-xl italic text-nord-accent md:text-2xl">
            — {SITE.name}
          </p>
        </div>
      </div>
    </section>
  )
}
