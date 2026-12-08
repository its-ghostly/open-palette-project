import { Header } from '../components/Header'
import styles from './Support.module.css'

export function Support() {
  return (
    <div className={`page ${styles.page}`}>
      <div className="hero-shell">
        <Header />
      </div>
      <main className={styles.main}>
        <h1 className={`${styles.message} fade-up`}>
          We are in the process of setting up fundraising means
        </h1>
      </main>
    </div>
  )
}
