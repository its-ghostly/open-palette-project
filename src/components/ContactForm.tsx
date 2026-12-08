import { useState } from 'react'
import type { FormEvent } from 'react'
import { forms } from '../config/forms'
import { site } from '../config/site'
import { CtaButton } from './CtaButton'
import styles from './ContactForm.module.css'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()

    if (!name || !email || !message) {
      setStatus('error')
      return
    }

    if (forms.contactEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(forms.contactEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        })
        if (!res.ok) throw new Error('Request failed')
        setStatus('success')
        form.reset()
      } catch {
        setStatus('error')
      }
      return
    }

    const subject = encodeURIComponent(`Palette Project contact from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setStatus('success')
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.title}>Contact Form</h2>

      <div className={styles.field}>
        <label htmlFor="contact-name">Name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email">Email address</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">Leave a message</label>
        <textarea id="contact-message" name="message" required />
      </div>

      <CtaButton type="submit" wide variant="maroon" className={styles.submit}>
        {status === 'sending' ? 'Sending…' : 'Submit'}
      </CtaButton>

      {status === 'success' && (
        <p className={`${styles.status} ${styles.ok}`}>
          Thanks! We will get back to you soon.
        </p>
      )}
      {status === 'error' && (
        <p className={`${styles.status} ${styles.err}`}>
          Something went wrong. Please email {site.email} directly.
        </p>
      )}

      <p className={styles.note}>Never submit passwords through this form.</p>
    </form>
  )
}
