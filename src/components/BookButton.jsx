import { SITE } from '../content'

const sizes = {
  sm: 'px-5 py-2.5 text-[11px] sm:text-xs',
  md: 'px-8 py-3.5 text-sm',
  lg: 'px-10 py-4 text-sm sm:px-12 sm:py-5 sm:text-base',
}

const variants = {
  accent:
    'bg-nord-accent text-nord-cream shadow-md ring-2 ring-nord-accent/40 hover:bg-nord-charcoal hover:ring-nord-charcoal/30 hover:shadow-lg',
  charcoal:
    'bg-nord-charcoal text-nord-cream shadow-lg hover:bg-nord-accent hover:shadow-xl',
}

export default function BookButton({
  variant = 'accent',
  size = 'md',
  className = '',
  children,
}) {
  return (
    <a
      href={SITE.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[44px] items-center justify-center rounded-full font-semibold uppercase tracking-widest transition duration-300 ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  )
}
