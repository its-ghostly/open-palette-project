import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { PageHero } from '../components/PageHero'
import { ScribbleFrame } from '../components/ScribbleFrame'
import { galleryItems } from '../config/gallery'
import styles from './Gallery.module.css'

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const activeItem = active !== null ? galleryItems[active] : null

  return (
    <div className="page">
      <div className="hero-shell">
        <Header />
        <PageHero title="Gallery" />
      </div>

      <ScribbleFrame>
        <div className={`${styles.intro} fade-up`}>
          <h2 className={styles.heading}>Postcard examples</h2>
          <p className={styles.copy}>
            A peek at the kind of artwork volunteers create — positive messages
            that get mailed out to brighten someone&apos;s day. Inspired?
            Download a template and make your own.
          </p>
          <p className={styles.note}>
            Want to share yours? Head to{' '}
            <Link to="/create">Create a Postcard</Link>.
          </p>
        </div>

        <ul className={`${styles.grid} fade-up-delay`}>
          {galleryItems.map((item, index) => (
            <li key={item.src}>
              <button
                type="button"
                className={styles.card}
                onClick={() => setActive(index)}
                aria-label={`View larger: ${item.alt}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
              </button>
              {item.credit ? (
                <p className={styles.itemCredit}>{item.credit}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </ScribbleFrame>

      {activeItem ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setActive(null)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setActive(null)
          }}
        >
          <button
            type="button"
            className={styles.close}
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            ×
          </button>
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            className={styles.lightboxImg}
            onClick={(e) => e.stopPropagation()}
          />
          {activeItem.credit ? (
            <p className={styles.credit}>{activeItem.credit}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
