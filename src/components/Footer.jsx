import { SITE } from '../content'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#hours', label: 'Hours' },
  { href: '#visit', label: 'Contact' },
]

const social = [
  { href: '#', label: 'Instagram' },
  { href: '#', label: 'Facebook' },
]

export default function Footer() {
  return (
    <footer className="bg-nord-sand/50 py-14 md:py-16" role="contentinfo">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:flex-row md:items-start md:justify-between md:px-8">
        <div>
          <p className="font-display text-2xl font-medium text-nord-charcoal">
            {SITE.name}
          </p>
          <p className="mt-2 max-w-xs text-sm text-nord-muted">
            {SITE.tagline}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-nord-muted">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="transition hover:text-nord-charcoal">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex gap-6 text-sm">
            {social.map(({ href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  className="text-nord-muted underline-offset-4 transition hover:text-nord-accent hover:underline"
                  aria-label={`${label} (placeholder)`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-nord-stone/40 px-5 pt-8 md:px-8">
        <p className="text-center text-xs text-nord-muted">
          © {new Date().getFullYear()} {SITE.name}.
        </p>
      </div>
    </footer>
  )
}
