import { Header } from '../components/Header'
import { ScribbleBorder } from '../components/ScribbleBorder'
import { TextWash } from '../components/TextWash'
import { CtaButton } from '../components/CtaButton'
import { site } from '../config/site'
import styles from './Home.module.css'

export function Home() {
  return (
    <div className={`page ${styles.home}`}>
      <section className={styles.hero}>
        <ScribbleBorder />
        <Header />
        <div className={`${styles.heroInner} fade-up`}>
          <TextWash className={styles.textWash} />
          <div className={styles.brandRow}>
            <h1 className={styles.title}>Open Palette</h1>
            <span className={styles.projectTag}>project</span>
          </div>
          <p className={styles.est}>
            <span className={styles.estMark} aria-hidden="true" />
            <span className={styles.estText}>est. {site.established}.</span>
          </p>
          <p className={styles.mission}>
            A youth-run nonprofit that turns volunteer&apos;s{' '}
            <strong>artwork</strong> into postcards that will be donated to kids,
            elders and anyone in need for a few motivational words! Each card
            promotes the spread of art and joy within our community.
          </p>
        </div>
      </section>

      <section className={styles.recruit}>
        <div className={`${styles.recruitInner} fade-up-delay`}>
          <div className={styles.recruitCopy}>
            <h2 className={styles.recruitTitle}>
              We are looking for board executives!
            </h2>
            <p>
              We&apos;re looking for people who <strong>care about art</strong>{' '}
              and community and want to help this youth-run nonprofit grow.
            </p>
            <p>
              <strong>No prior experience</strong> is needed for some roles but
              commitment is required for all roles! DM us{' '}
              <strong>{site.instagram}</strong> or email{' '}
              <strong>{site.email}</strong>
            </p>
            <p className={styles.footnote}>
              No age, experience, or background required.
            </p>
          </div>
          <div className={styles.ctaWrap}>
            <CtaButton formKey="boardPosition" wide>
              Board Position Form
            </CtaButton>
          </div>
        </div>
      </section>
    </div>
  )
}
