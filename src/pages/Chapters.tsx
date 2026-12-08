import { Header } from '../components/Header'
import { PageHero } from '../components/PageHero'
import { ScribbleFrame } from '../components/ScribbleFrame'
import { CtaButton } from '../components/CtaButton'
import { site } from '../config/site'
import styles from './Chapters.module.css'

export function Chapters() {
  return (
    <div className="page">
      <div className="hero-shell">
        <Header />
        <PageHero title="Starting a chapter" />
      </div>

      <ScribbleFrame>
        <div className={`${styles.stack} fade-up`}>
          <h2 className={styles.heading}>
            Start a chapter at your school or community! Learn how to start an
            Open Palette Project chapter with the guide and find answers to any
            FAQ about chapters below.
          </h2>
          <p className={styles.email}>
            If you have any questions regarding chapters please email{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <CtaButton formKey="startChapter" wide>
            Starting a Chapter Form
          </CtaButton>

          <div className={styles.faq}>
            <h3 className={styles.faqTitle}>Chapter FAQ</h3>
            <details className={styles.item}>
              <summary>Do I need experience to start a chapter?</summary>
              <p>
                No. Chapters are passion projects — we provide guidance as you
                build your team, recruit volunteers, and organize postcard
                drives.
              </p>
            </details>
            <details className={styles.item}>
              <summary>Is starting a chapter required to volunteer?</summary>
              <p>
                Not at all. Anyone can create and submit postcard designs for
                volunteer hours. Starting a chapter is optional, but it&apos;s a
                great leadership extracurricular.
              </p>
            </details>
            <details className={styles.item}>
              <summary>Where can chapters be based?</summary>
              <p>
                Anywhere! Volunteers and chapters can operate from any country,
                state, or community. Art and kindness travel well.
              </p>
            </details>
          </div>
        </div>
      </ScribbleFrame>
    </div>
  )
}
