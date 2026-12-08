import { Header } from '../components/Header'
import { PageHero } from '../components/PageHero'
import { ScribbleFrame } from '../components/ScribbleFrame'
import { ContactForm } from '../components/ContactForm'
import { site } from '../config/site'
import styles from './Contact.module.css'

function GmailIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5v-11Z"
      />
      <path
        fill="#fff"
        d="M3.2 6.2 12 12.4l8.8-6.2v1.3L12 13.9 3.2 7.5V6.2Z"
      />
      <path fill="#C5221F" d="M3.2 6.2V17.5H2V6.5c0-.1 0-.2.05-.3L3.2 6.2Z" />
      <path fill="#C5221F" d="M20.8 6.2 22 6.2c0 .1.05.2.05.3v11h-1.25V6.2Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="ig" x1="0" y1="24" x2="24" y2="0">
          <stop stopColor="#f58529" />
          <stop offset="0.5" stopColor="#dd2a7b" />
          <stop offset="1" stopColor="#8134af" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#ig)" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="#fff" />
    </svg>
  )
}

export function Contact() {
  return (
    <div className="page">
      <div className="hero-shell">
        <Header />
        <PageHero title="Contact" />
      </div>

      <ScribbleFrame>
        <div className={`${styles.stack} fade-up`}>
          <p className={styles.intro}>
            If you have any questions or concerns please reach out to:
          </p>

          <div className={styles.channels}>
            <a className={styles.channel} href={`mailto:${site.email}`}>
              <GmailIcon />
              <span>{site.email}</span>
            </a>
            <a
              className={styles.channel}
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
              <span>{site.instagram}</span>
            </a>
          </div>

          <p className={styles.or}>Or fill out this form below</p>
          <ContactForm />
        </div>
      </ScribbleFrame>
    </div>
  )
}
