import { GALLERY_IMAGES } from '../content'

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="border-y border-nord-sand bg-nord-cream py-20 md:py-28"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="mb-12 text-center md:mb-16">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-nord-accent">
            In the room
          </p>
          <h2
            id="gallery-heading"
            className="font-display text-3xl font-medium text-nord-charcoal md:text-4xl"
          >
            Light, texture, appetite
          </h2>
        </header>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_IMAGES.map((img) => (
            <li
              key={img.src}
              className="group overflow-hidden rounded-sm bg-nord-sand shadow-sm ring-1 ring-nord-stone/20"
            >
              <figure className="relative aspect-[4/3] w-full">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-nord-charcoal/90 via-nord-charcoal/45 to-transparent px-4 pb-3 pt-14">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-nord-cream">
                    {img.caption}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
