import { SurveyForm } from '../../components/common/SurveyForm/SurveyForm'
import { SURVEY_HASH } from '../../routes'
import styles from './Contact.module.css'

const OFFICE_IMAGE =
  'https://images.pexels.com/photos/27299956/pexels-photo-27299956.jpeg?auto=compress&cs=tinysrgb&w=1200'

export function Contact() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.heroEyebrow}>CONTACT · CONTROL DESK &amp; SITE SURVEYS</p>
          <h1 className={styles.heroTitle}>
            Tell us about
            <br />
            <span className={styles.heroAccent}>the post</span>
          </h1>
          <p className={styles.heroLede}>
            No quote before the walk. A supervisor reads the perimeter, the posts and the shift
            pattern, writes the scope, then prices against it — usually inside two working days.
          </p>

          <div className={styles.tiles}>
            <a className={styles.tile} href="tel:01146267000">
              <p className={styles.tileLabel}>CONTROL DESK · 24 HOURS</p>
              <p className={styles.tileValue}>011-46267000</p>
            </a>
            <a className={styles.tileMid} href="tel:9958093720">
              <p className={styles.tileLabel}>MOBILE</p>
              <p className={styles.tileValue}>99580 93720</p>
            </a>
            <a className={styles.tileEnd} href="mailto:security@hawkeyeprotection.in">
              <p className={styles.tileLabel}>EMAIL</p>
              <p className={styles.tileEmail}>
                security@
                <br />
                hawkeyeprotection.in
              </p>
            </a>
          </div>
        </div>
      </section>

      <section className={styles.main}>
        <div className={styles.mainInner}>
          <div id={SURVEY_HASH} className={styles.formCard}>
            <SurveyForm />
          </div>

          <div className={styles.side}>
            <div className={styles.urgent}>
              <p className={styles.urgentLabel}>URGENT REQUIREMENT</p>
              <p className={styles.urgentTitle}>Guard needed today?</p>
              <p className={styles.urgentBody}>
                Call rather than filling the form. Emergency cover comes from the reserve pool and
                can be posted the same day wherever we hold a licence.
              </p>
              <a className={styles.urgentCta} href="tel:01146267000">
                Call the control desk
              </a>
            </div>

            <div className={styles.infoCard}>
              <p className={styles.infoLabel}>REGISTERED OFFICE</p>
              <p className={styles.infoAddress}>
                109, 1st Floor, CSC DDA Market No. 1, Chittaranjan Park, New Delhi 110019
              </p>
              <p className={styles.infoHours}>
                Office hours Mon–Sat, 09:30–18:00.
                <br />
                Control desk answers 24 hours.
              </p>
            </div>

            <div className={styles.officeSlot}>
              <img className={styles.officeImg} src={OFFICE_IMAGE} alt="The C.R. Park office" />
            </div>

            <div className={styles.infoCard}>
              <p className={styles.infoLabel}>LOOKING FOR WORK?</p>
              <p className={styles.workTitle}>Guards and ex-servicemen</p>
              <p className={styles.workBody}>
                Walk in with Aadhaar, address proof, discharge book if you have one, and two
                photographs. Selection boards sit on weekday mornings.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
