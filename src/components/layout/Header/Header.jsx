import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import logo from '../../../assets/images/brand/logo-hawkeye-lockup.svg'
import { useOpenState } from '../../../hooks/useOpenState'
import { useSurveyCta } from '../../../hooks/useSurveyCta'
import { ROUTES } from '../../../routes'
import styles from './Header.module.css'

export function Header() {
  const openState = useOpenState()
  const requestSurvey = useSurveyCta()
  const { pathname } = useLocation()
  // The menu remembers the page it was opened on, so any navigation (a link,
  // the logo, browser back) closes it without an extra effect.
  const [openOn, setOpenOn] = useState(null)
  const menuOpen = openOn === pathname
  const setMenuOpen = (open) => setOpenOn(open ? pathname : null)

  // While the mobile menu is open: Escape closes it and the page behind stays put.
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenOn(null)
    }
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logoLink} onClick={() => setMenuOpen(false)}>
          <img className={styles.logo} src={logo} alt="Hawk Eye Protection Services" />
        </NavLink>

        <button
          type="button"
          className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
        </button>

        <div id="site-menu" className={`${styles.menu} ${menuOpen ? styles.menuOpen : ''}`}>
          <nav className={styles.nav}>
            {ROUTES.map((route) => (
              <NavLink
                key={route.path}
                to={route.path}
                end={route.path === '/'}
                className={({ isActive }) => (isActive ? styles.navLinkActive : styles.navLink)}
                onClick={() => setMenuOpen(false)}
              >
                {route.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <span className={styles.status}>
              <span className={styles.statusDot} />
              {openState}
            </span>
            <a className={styles.callLink} href="tel:01146267000">
              011-46267000
            </a>
            <button
              type="button"
              className={styles.surveyButton}
              onClick={() => {
                setMenuOpen(false)
                requestSurvey()
              }}
            >
              Request a site survey
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
