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
            volunteer hours by creating postcard designs and sending them in
            through the postcard submission form below.
          </p>
          <p className={styles.copy}>
            Become a part of our wonderful volunteers. Take a minute to fill out
            the volunteer form below.
          </p>
          <CtaButton formKey="volunteer" wide>
            Volunteer Form
          </CtaButton>

          <hr className={styles.divider} />

          <p className={styles.copy}>
            Complete this form to submit your postcards and request verification
            of your volunteer service hours.
          </p>
          <ul className={styles.bullets}>
            <li>
              Postcards can be created from any location — any country, state, or
              continent.
            </li>
            <li>No experience or age is required, only effort.</li>
            <li>
              We will keep track of your service hours. DM or email us if you
              would like to know your total.
            </li>
            <li>
              If you enjoy volunteering with us, please consider starting a
              chapter — a great passion project and extracurricular, with
              guidance from our team.
            </li>
          </ul>
          <CtaButton formKey="submitPostcards" wide>
            Submit Postcards for Volunteer Hours
          </CtaButton>
        </div>
      </ScribbleFrame>
    </div>
  )
}
