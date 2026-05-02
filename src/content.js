/** Central copy & data — edit here when adapting for a real client */

export const SITE = {
  name: 'Norð Bistro',
  tagline: 'Coastal Nordic. Seasonal plates.',
  headline: 'A modern Nordic dining experience in the heart of Copenhagen',
  bookingUrl: 'https://book.easytable.com/demo',
  phone: '+45 32 12 45 67',
  phoneHref: 'tel:+4532124567',
  email: 'hello@nordbistro.dk',
  addressLine: 'Strandgade 42',
  cityLine: '1401 Copenhagen, Denmark',
}

/** Booking CTAs — repeated in nav, hero, menu, contact */
export const CTA = {
  nav: 'Book now',
  heroPrimary: 'Reserve your table',
  heroUrgency: 'Weekends fills fast — lock in your date.',
  menuClosing: 'Reserve your table today',
  menuButton: 'Book now',
  contactHeadline: 'Reserve your table today',
  contactSub:
    'Friday & Saturday go first. Tap below or call — we will confirm within hours.',
  contactButton: 'Reserve your table',
}

/** Social proof (demo placeholder — replace with real reviews for production) */
export const TRUST = {
  hookLine: 'A favorite among locals for modern Nordic dining',
  googleRating: '4.8',
  googleLabel: 'Rated 4.8 on Google',
  localsLine: 'Loved by locals in Copenhagen',
  quote: "Best Nordic food experience we've had.",
  quoteAttribution: 'Silas Gaard',
}

export const ABOUT = {
  paragraphs: [
    'Norð Bistro began as a small kitchen obsessed with what grows nearby — herbs from coastal dunes, fish landed the same morning, and vegetables from growers we know by name.',
    'We keep the room soft: linen, candlelight, and windows that face the water. The food is modern Nordic — precise, unfussy, and meant to be shared slowly.',
  ],
}

export const MENU_ITEMS = [
  {
    category: 'Starters',
    items: [
      {
        name: 'Pickled herring & rye',
        description: 'House cure, brown butter, crispy onions.',
        price: '125 kr',
      },
      {
        name: 'Roasted beet & skyr',
        description: 'Hazelnut dukkah, dill oil, sea salt.',
        price: '115 kr',
      },
    ],
  },
  {
    category: 'Mains',
    items: [
      {
        name: 'Charred cod',
        description: 'Samphire, lemon verbena, brown shrimp butter.',
        price: '285 kr',
        signature: true,
      },
      {
        name: 'Lamb & spring roots',
        description: 'Slow-roasted shoulder, parsley root purée.',
        price: '295 kr',
      },
    ],
  },
  {
    category: 'Desserts',
    items: [
      {
        name: 'Brown cheese crémeux',
        description: 'Cloudberry, oat crumble, whey caramel.',
        price: '95 kr',
      },
      {
        name: 'Sea buckthorn sorbet',
        description: 'Meringue, white chocolate, thyme.',
        price: '85 kr',
      },
    ],
  },
]

export const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    alt: 'Elegant plated dish with garnish',
    caption: 'Plates from the pass',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    alt: 'Warm restaurant interior with tables',
    caption: 'Evening service',
  },
  {
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    alt: 'Grilled meat with vegetables',
    caption: 'From the charcoal grill',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    alt: 'Wine glasses on a wooden table',
    caption: 'Outdoor seating',
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    alt: 'Assorted dishes on a rustic table',
    caption: 'Fresh seafood',
  },
  {
    src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    alt: 'Artisan bread and butter',
    caption: 'House breads & butter',
  },
]

export const OPENING_HOURS = [
  { day: 'Monday', hours: 'Closed' },
  { day: 'Tuesday', hours: '17:00 — 22:00' },
  { day: 'Wednesday', hours: '17:00 — 22:00' },
  { day: 'Thursday', hours: '17:00 — 22:00' },
  { day: 'Friday', hours: '17:00 — 23:00' },
  { day: 'Saturday', hours: '12:00 — 23:00' },
  { day: 'Sunday', hours: '12:00 — 21:00' },
]
