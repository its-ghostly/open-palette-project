import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { PageHero } from '../components/PageHero'
import { ScribbleFrame } from '../components/ScribbleFrame'
import { CtaButton } from '../components/CtaButton'
import { site } from '../config/site'
import styles from './CreatePostcard.module.css'

export function CreatePostcard() {
  return (
    <div className="page">
      <div className="hero-shell">
        <Header />
        <PageHero title="Create a Postcard" />
      </div>

      <ScribbleFrame>
        <div className={`${styles.stack} fade-up`}>
          <h2 className={styles.heading}>How it works</h2>
          <ol className={styles.steps}>
            <li>Design the front with a positive, uplifting message.</li>
            <li>
              Download our {site.postcardSize} template (or cut blank cardstock
              to size) and create your artwork.
            </li>
            <li>
              Mail finished cards to us, or use option 2: virtual submission
              with a high-quality, clear photo or scan.
            </li>
          </ol>

          <hr className={styles.divider} />

          <h2 className={styles.heading}>Postcard format</h2>
          <p className={styles.copy}>
            Please design the front according to the guidelines below. Leave the
            back blank — do not decorate it. Standard size is{' '}
            <strong>{site.postcardSize}</strong> (landscape or portrait).
          </p>

          <div className={styles.formatRow}>
            <figure className={styles.formatCard}>
              <figcaption className={styles.formatLabel}>
                Front (standard format)
              </figcaption>
              <div className={`${styles.preview} ${styles.frontPreview}`}>
                <span className={styles.artworkWord}>Artwork</span>
              </div>
              <p className={styles.caption}>
                Your design should include a positive / uplifting message — feel
                free to be as creative as you want!
              </p>
            </figure>
          </div>

          <div className={styles.reqGrid}>
            <section className={`${styles.req} ${styles.reqBlue}`}>
              <h3>Submission requirements</h3>
              <ul>
                <li>Digital Size: 4&quot; by 6&quot; (landscape or portrait)</li>
                <li>Image must be clear and high resolution</li>
                <li>
                  Do not include shadows, glare, reflections, perspective
                  distortion, or visible backgrounds.
                </li>
                <li>Avoid blurriness, pixelation, and uneven lighting</li>
                <li>File format: JPEG or PNG</li>
                <li>
                  SUBMIT the front DESIGN ONLY — leave the back blank and do not
                  decorate it
                </li>
              </ul>
            </section>

            <section className={`${styles.req} ${styles.reqPink}`}>
              <h3>Design requirements</h3>
              <ul>
                <li>Include an encouraging message within the design</li>
                <li>Be original and personally created</li>
                <li>
                  (you may use non-copyrighted digital images to make a collage
                  or digital design)
                </li>
                <li>Be appropriate for ALL ages</li>
                <li>Any medium or art style is accepted!</li>
              </ul>
            </section>

            <section className={`${styles.req} ${styles.reqYellow}`}>
              <h3>Don&apos;t hesitate!</h3>
              <p>
                We can&apos;t wait to see your designs! Your work will bring joy
                to those who receive your postcards-simple piece of art and a
                thoughtful message can brighten someone&apos;s day and remind
                them that they are cared for. Your creativity makes a
                difference!
              </p>
            </section>
          </div>

          <hr className={styles.divider} />

          <h2 className={styles.heading}>Download the template</h2>
          <p className={styles.copy}>
            Printable front layout at {site.postcardSize}. Print at 100%, then
            cut on the outer border. Decorate the front only.
          </p>
          <CtaButton href="/postcard-template.pdf" wide>
            Download Postcard Template (PDF)
          </CtaButton>

          <hr className={styles.divider} />

          <h2 className={styles.heading}>Option 1: Ship it to us</h2>
          <ol className={styles.steps}>
            <li>Finish your postcard(s) on {site.postcardSize} cardstock.</li>
            <li>
              Mail them to:{' '}
              <strong className={styles.address}>{site.mailingAddress}</strong>
            </li>
            <li>
              Until a permanent address is posted, DM us on Instagram (
              <a href={site.instagramUrl}>{site.instagram}</a>) or email{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a> for the current
              shipping address.
            </li>
          </ol>

          <hr className={styles.divider} />

          <div id="submit" className={styles.submitBlock}>
            <h2 className={styles.heading}>
              Option 2: Virtual submission
            </h2>
            <p className={styles.copy}>
              Prefer to submit online instead of mailing? Complete this form to
              send your postcards and request verification of your volunteer
              service hours. Upload a high-quality, clear picture or scan of
              each design. Need a template or inspiration? Browse the{' '}
              <Link to="/gallery">Gallery</Link>.
            </p>
            <ul className={styles.bullets}>
              <li>
                Virtual submissions must be a high-quality, clear picture or
                scan — sharp, well-lit, and easy to read.
              </li>
              <li>
                Postcards can be created from any location — any country, state,
                or continent.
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
              Submit Virtually for Volunteer Hours
            </CtaButton>
          </div>
        </div>
      </ScribbleFrame>
    </div>
  )
}
