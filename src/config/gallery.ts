export type GalleryItem = {
  src: string
  alt: string
  credit?: string
}

/**
 * Drop real postcard scans/photos into public/gallery/ and update this list.
 */
export const galleryItems: GalleryItem[] = [
  {
    src: '/gallery/berry-sweet.jpg',
    alt: 'Example postcard with strawberries, flowers, a cat, and the words “You are berry sweet”',
    credit: 'Michele Meyers — “Berry sweet”',
  },
  {
    src: '/gallery/be-kind.jpg',
    alt: 'Example postcard showing hands holding yellow flowers with the words “Be kind, always”',
    credit: 'Annie Liang — “Be kind”',
  },
]
