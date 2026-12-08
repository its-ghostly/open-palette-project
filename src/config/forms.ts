/**
 * Paste your Google Form URLs here when ready.
 * Leave empty to show a "coming soon" note on click.
 */
export const forms = {
  boardPosition: '',
  volunteer: '',
  submitPostcards: '',
  startChapter: '',
  /** Optional Formspree endpoint, e.g. https://formspree.io/f/xxxxxx */
  contactEndpoint: '',
} as const

export type FormKey = keyof Omit<typeof forms, 'contactEndpoint'>
