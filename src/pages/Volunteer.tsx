import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { PageHero } from '../components/PageHero'
import { ScribbleFrame } from '../components/ScribbleFrame'
import { CtaButton } from '../components/CtaButton'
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
          <h2 className={styles.heading}>Join us today!</h2>
          <p className={styles.copy}>
            Thank you for choosing to contribute your creativity to our
            community — every postcard you make will directly help brighten
            someone else&apos;s day! We are currently working on providing
            in-person volunteering opportunities. Right now you can earn
            volunteer hours by creating postcard designs and submitting them
            online on the Create a Postcard page.
          </p>
          <p className={styles.copy}>
            Become a part of our wonderful volunteers. Take a minute to fill out
            the volunteer form below.
          </p>
          <CtaButton formKey="volunteer" wide>
            Volunteer Form
          </CtaButton>

          <p className={styles.copy}>
            Ready to send designs? Mail them in, or use option 2 (virtual
            submission) on <Link to="/create#submit">Create a Postcard</Link>.
            Browse the <Link to="/gallery">Gallery</Link> for inspiration.
          </p>
        </div>
      </ScribbleFrame>
    </div>
  )
}
