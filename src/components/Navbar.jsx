import { useEffect, useState } from 'react'
import { profile } from '../data/portfolioData'

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const scrollTo = (e, id) => {
    e.preventDefault()
    setMobileOpen(false)
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.getElementById(id)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  const navItems = [
    { label: 'Work', id: 'work' },
    { label: 'Color Lab', id: 'grade-studio' },
    { label: 'Toolkit', id: 'software' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ]

  return (
    <header className={`nav-container ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav-content">
        <div className="nav-logo">
          <a href="#" onClick={(e) => scrollTo(e, 'top')} className="nav-logo-link">
            <div className="nav-electric-emblem" aria-hidden="true">
              <img
                src={profile.avatarUrl}
                alt=""
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 0 8px rgba(0, 240, 255, 0.55))',
                }}
              />
            </div>
            <div className="nav-logo-text-group">
              <span className="nav-logo-brand">{profile.brandFirst}</span>
              <span className="nav-logo-sub">{profile.brandSecond}</span>
            </div>
          </a>
        </div>

        <div className="nav-desktop-links">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(e) => scrollTo(e, item.id)}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <a
            href="#contact"
            className="nav-contact-cta"
            onClick={(e) => scrollTo(e, 'contact')}
          >
            Inquire
          </a>

          <button
            type="button"
            className={`nav-mobile-toggle ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
          >
            <span className="line" />
            <span className="line" />
            <span className="line" />
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav-menu"
        className={`nav-mobile-menu ${mobileOpen ? 'open' : ''}`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="mobile-links">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(e) => scrollTo(e, item.id)}>
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="mobile-theme-toggle"
            onClick={() => {
              toggleTheme()
              setMobileOpen(false)
            }}
          >
            Switch to {theme === 'dark' ? 'Light Mode ☼' : 'Dark Mode ☽'}
          </button>
        </div>
      </div>
    </header>
  )
}
