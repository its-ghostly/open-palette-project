import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { PageHero } from '../components/PageHero'
import { ScribbleFrame } from '../components/ScribbleFrame'
import styles from './Volunteer.module.css'

export function Volunteer() {
  return (
    <div className="page">
      <div className="hero-shell">
        <Header />
        <PageHero title="Volunteer" />
      </div>

      <ScribbleFrame>
        <div className={`${styles.stack} fade-up`}>
          <h2 className={styles.heading}>This page is archived</h2>
          <p className={styles.copy}>
            Our dedicated volunteer signup page is no longer active. You can
            still support the project by creating postcards or starting a
            chapter.
          </p>
          <p className={styles.copy}>
            Head to <Link to="/create">Create a Postcard</Link> to design and
            submit artwork, browse the <Link to="/gallery">Gallery</Link> for
            inspiration, or visit <Link to="/chapters">Start a Chapter</Link>{' '}
            if you want to build a local team. Questions?{' '}
            <Link to="/contact">Contact us</Link>.
          </p>
        </div>
      </ScribbleFrame>
    </div>
  )
}
