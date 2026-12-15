import { useState } from 'react'
import emailjs from '@emailjs/browser'
import styles from './SurveyForm.module.css'

// EmailJS account settings, read at build time. Set them in .env.local for local
// work and in the hosting dashboard (Vercel → Settings → Environment Variables).
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
const EMAILJS_READY = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey)

const STEP_NAMES = ['THE SITE', 'WHAT YOU NEED', 'YOUR DETAILS']

/** The site-audit request form. One form, used on Home and on Contact. */
export function SurveyForm() {
  const [step, setStep] = useState(1)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const next = () => setStep((s) => Math.min(3, s + 1))
  const prev = () => setStep((s) => Math.max(1, s - 1))

  if (sent) {
    return (
      <div className={styles.confirmation}>
        <p className={styles.confirmationTitle}>Request logged</p>
        <p className={styles.confirmationBody}>
          A supervisor will call to fix a survey time. Urgent requirement — call 011-46267000 now.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault()
        if (sending) return
        setError('')
        if (!EMAILJS_READY) {
          setError('The form is not connected yet. Please call 011-46267000 instead.')
          return
        }
        // All three steps stay in the form (only the current one is shown), so
        // every answer is still here at submit time.
        const data = Object.fromEntries(new FormData(e.currentTarget))
        setSending(true)
        try {
          await emailjs.send(
            EMAILJS.serviceId,
            EMAILJS.templateId,
            {
              site_type: data.siteType,
              city: data.city || '—',
              service: data.service,
              headcount: data.count || '—',
              start_date: data.start || '—',
              name: data.name,
              company: data.company || '—',
              phone: data.phone,
              page: window.location.href,
              submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
            },
            { publicKey: EMAILJS.publicKey },
          )
          setSent(true)
        } catch {
          setError('Your request could not be sent. Please try again, or call 011-46267000.')
        } finally {
          setSending(false)
        }
      }}
    >
      <div className={styles.stepHeader}>
        <p className={styles.stepLabel}>STEP {step} / 3</p>
        <p className={styles.stepName}>{STEP_NAMES[step - 1]}</p>
      </div>

      <div className={styles.progress}>
        <span className={`${styles.segment} ${styles.segmentActive}`} />
        <span className={`${styles.segment} ${step >= 2 ? styles.segmentActive : ''}`} />
        <span className={`${styles.segment} ${step >= 3 ? styles.segmentActive : ''}`} />
      </div>

      <div className={styles.fieldset} hidden={step !== 1}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>SITE TYPE</span>
            <select name="siteType" className={styles.select}>
              <option>Office / corporate campus</option>
              <option>Hospital</option>
              <option>Retail or restaurant</option>
              <option>Residential society</option>
              <option>Showroom</option>
              <option>Event</option>
            </select>
          </label>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>CITY / LOCALITY</span>
            <input name="city" placeholder="e.g. Nehru Place" className={styles.input} />
          </label>
          <button
            type="button"
            onClick={next}
            className={`${styles.buttonPrimary} ${styles.buttonStart}`}
          >
            Next: what you need &rarr;
          </button>
        </div>

      <div className={styles.fieldset} hidden={step !== 2}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>SERVICE</span>
            <select name="service" className={styles.select}>
              <option>Manned guarding</option>
              <option>Gunman / armed guard</option>
              <option>PSO / personal protection</option>
              <option>Bouncers &amp; event security</option>
              <option>Mobile patrol</option>
              <option>Housekeeping &amp; helpers</option>
            </select>
          </label>
          <div className={styles.fieldRow}>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>HEADCOUNT</span>
              <input name="count" inputMode="numeric" placeholder="6" className={styles.input} />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>START DATE</span>
              <input name="start" type="date" className={styles.input} />
            </label>
          </div>
          <div className={styles.actions}>
            <button type="button" onClick={prev} className={styles.buttonSecondary}>
              &larr; Back
            </button>
            <button type="button" onClick={next} className={styles.buttonPrimary}>
              Next: your details &rarr;
            </button>
          </div>
        </div>

      <div className={styles.fieldset} hidden={step !== 3}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>NAME</span>
            <input name="name" required className={styles.input} />
          </label>
          <div className={styles.fieldRow}>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>COMPANY</span>
              <input name="company" className={styles.input} />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>PHONE</span>
              <input name="phone" required inputMode="tel" className={styles.input} />
            </label>
          </div>
          <div className={styles.actions}>
            <button type="button" onClick={prev} className={styles.buttonSecondary}>
              &larr; Back
            </button>
            <button type="submit" className={styles.buttonSubmit} disabled={sending}>
              {sending ? 'Sending…' : <>Send request &rarr;</>}
            </button>
          </div>
          {error && (
            <p className={styles.errorNote} role="alert">
              {error}
            </p>
          )}
        </div>
    </form>
  )
}
