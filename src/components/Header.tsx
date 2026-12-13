import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/create', label: 'Create a Postcard' },
  { to: '/chapters', label: 'Start a Chapter' },
  { to: '/support', label: 'Support Us' },
  { to: '/contact', label: 'Contact' },
] as const

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className={styles.header}>
      <NavLink
        to="/"
        className={styles.logoLink}
        aria-label="Palette Project home"
        onClick={() => setOpen(false)}
      >
        <img src="/logo.png" alt="" className={styles.logo} />
      </NavLink>

      <button
        type="button"
        className={styles.menuBtn}
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="site-nav"
        className={`${styles.nav} ${open ? styles.navOpen : ''}`}
        aria-label="Primary"
      >
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.linkActive : ''}`
            }
            onClick={() => setOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
