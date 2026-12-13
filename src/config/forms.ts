/**
 * Paste your Google Form URLs here when ready.
 * Leave empty to show a "coming soon" note on click.
 */
export const forms = {
  boardPosition: '',
  volunteer:
    'https://docs.google.com/forms/u/1/d/e/1FAIpQLScHVrkv0Fvlgh6iLini46prbSr13qvjb2OCv91941u0odzmqg/viewform?usp=header',
  submitPostcards:
    'https://docs.google.com/forms/d/15kyKhrqoCBChiojTR3Jy5jfZSTL0K-MC9aTO9j424to/edit?ts=6b1713e0',
  startChapter:
    'https://docs.google.com/forms/d/e/1FAIpQLSfaR0X0Fek5sP8KMNUC_T3DUBBWpwKxwuqTHsxIJGdsKiHblA/viewform',
  /** Optional Formspree endpoint, e.g. https://formspree.io/f/xxxxxx */
  contactEndpoint: '',
} as const

export type FormKey = keyof Omit<typeof forms, 'contactEndpoint'>
