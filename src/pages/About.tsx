import { Header } from '../components/Header'
import { PageHero } from '../components/PageHero'
import { ScribbleFrame } from '../components/ScribbleFrame'
import styles from './About.module.css'

const reasons = [
  'Service / volunteering hours',
  'US-based volunteers are eligible for the Presidential Volunteer Service Award',
  'Make a community impact',
  'Expand leadership roles',
  'Receive recognition (PVSA, NHS, scholarships, VOTM, COTM)',
  'No required experience, age, or background',
  'Spread positivity and foster a love for art!',
]

export function About() {
  return (
    <div className="page">
      <div className="hero-shell">
        <Header />
        <PageHero title="About" />
      </div>

      <ScribbleFrame yellowWash>
        <div className={`${styles.who} fade-up`}>
          <div className={styles.whoHeader}>
            <img src="/logo.png" alt="" className={styles.miniLogo} />
            <h2 className={styles.heading}>Who are we?</h2>
          </div>
          <p className={styles.body}>
            We are a youth-led nonprofit organization that creates postcards from
            the designs of our volunteers and sends them to soldiers, youth,
            seniors, patients, and more in order to spread messages of positivity
            and promote art and design.
          </p>
        </div>

        <div className={`${styles.why} fade-up-delay`}>
          <h2 className={styles.whyTitle}>Why should you join?</h2>
          <ul className={styles.list}>
            {reasons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </ScribbleFrame>
    </div>
  )
}
