import { useEffect, useState } from 'react'
import { SITE, CTA } from '../content'
import BookButton from './BookButton'

const links = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#hours', label: 'Hours' },
  { href: '#visit', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-nord-sand/80 bg-nord-cream/90 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-nord-cream/70 backdrop-blur-sm'
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:gap-6 md:px-8"
        aria-label="Primary"
      >
        <a
          href="#"
          className="font-display text-2xl font-medium tracking-tight text-nord-charcoal transition-colors hover:text-nord-accent"
        >
          {SITE.name}
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium tracking-wide text-nord-muted md:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="transition-colors hover:text-nord-charcoal"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <BookButton variant="accent" size="sm" className="shadow-md">
          {CTA.nav}
        </BookButton>
      </nav>
    </header>
  )
}
