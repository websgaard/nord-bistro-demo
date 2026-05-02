import { MENU_ITEMS, CTA } from '../content'
import BookButton from './BookButton'

function CategoryIcon({ label }) {
  const cls = 'h-9 w-9 shrink-0 stroke-current text-nord-accent'
  if (label === 'Starters') {
    return (
      <svg className={cls} fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M12 3v4M8 7h8M7 10h10l-1 9H8L7 10z"
        />
      </svg>
    )
  }
  if (label === 'Mains') {
    return (
      <svg className={cls} fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M8 4v5c0 3 2 5 4 6m0-11v11m4-16v5c0 3-2 5-4 6"
        />
      </svg>
    )
  }
  return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M12 21a8 8 0 008-8c0-4-3-7-8-11-5 4-8 7-8 11a8 8 0 008 8z"
      />
      <path strokeWidth="1.5" d="M9 10h6M9 14h4" strokeLinecap="round" />
    </svg>
  )
}

export default function MenuPreview() {
  return (
    <section
      id="menu"
      className="bg-gradient-to-b from-nord-sand/50 via-nord-sand/30 to-nord-cream py-20 md:py-28"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="mb-14 max-w-2xl md:mb-16">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-nord-accent">
            Seasonal selection
          </p>
          <h2
            id="menu-heading"
            className="font-display text-3xl font-medium text-nord-charcoal md:text-4xl"
          >
            From our kitchen
          </h2>
          <p className="mt-4 text-nord-muted md:text-lg">
            Small plates change with the tide. Here is what we are plating right
            now — ask your server for allergens and tonight's off-menu specials.
          </p>
        </header>
        <div className="grid gap-14 md:grid-cols-3 md:gap-10 lg:gap-12">
          {MENU_ITEMS.map((block) => (
            <div key={block.category}>
              <div className="mb-6 flex items-center gap-3 border-b border-nord-stone/55 pb-4">
                <CategoryIcon label={block.category} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl font-medium text-nord-charcoal">
                    {block.category}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-nord-muted">
                    {block.items.length} plates
                  </p>
                </div>
              </div>
              <ul className="space-y-2">
                {block.items.map((item, itemIndex) => (
                  <li key={item.name}>
                    {itemIndex > 0 ? (
                      <div
                        className="my-4 h-px bg-gradient-to-r from-transparent via-nord-stone/45 to-transparent"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div
                      className={`rounded-lg border p-4 transition duration-300 md:p-5 ${
                        item.signature
                          ? 'border-nord-accent/50 bg-white/90 shadow-md ring-1 ring-nord-accent/25 hover:border-nord-accent hover:shadow-lg'
                          : 'border-nord-stone/25 bg-white/40 hover:border-nord-stone/50 hover:bg-white/85 hover:shadow-md'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-lg font-medium text-nord-charcoal">
                            {item.name}
                          </span>
                          {item.signature ? (
                            <span className="rounded-full bg-nord-accent/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-nord-accent">
                              Signature
                            </span>
                          ) : null}
                        </div>
                        <span className="text-sm tabular-nums font-medium text-nord-accent">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-nord-muted">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-sm border border-nord-stone/40 bg-nord-cream/90 p-8 text-center shadow-sm md:p-10">
          <p className="font-display text-xl text-nord-charcoal md:text-2xl">
            {CTA.menuClosing}
          </p>
          <p className="mt-2 text-sm text-nord-muted">
            Limited seats · Same-day rarely guaranteed on Fri–Sat
          </p>
          <div className="mt-6 flex justify-center">
            <BookButton variant="charcoal" size="lg">
              {CTA.menuButton}
            </BookButton>
          </div>
        </div>
      </div>
    </section>
  )
}
