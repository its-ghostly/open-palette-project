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
  {
    src: '/gallery/glad.jpg',
    alt: 'Example postcard of stuffed animals resting in tall grass under a blue sky with the words “I’m so glad You’re here”',
    credit: 'LU-Emma — “Glad”',
  },
  {
    src: '/gallery/after-the-storm.jpg',
    alt: 'Example postcard with flowers, a bee, a rainbow, and a sun with the words “After the storm’s when the flowers bloom”',
    credit: 'MAGDON-ISMAIL-Anika — “After the storm”',
  },
]
