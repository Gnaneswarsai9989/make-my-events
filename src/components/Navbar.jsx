import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BUSINESS } from '../config'
import ThemeToggle from './ThemeToggle'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/surprises', label: 'Surprises' },
  { to: '/themes', label: 'Themes' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(null)
  const { pathname, hash } = useLocation()
  const current = pathname

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    setOpen(false)
    if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 120)
  }, [pathname, hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const pillOn = hover ?? current
  // pages open on a dark photo/video banner (except /admin) → white links on clear glass until scrolled
  const overDark = !scrolled && !open && !pathname.startsWith('/admin')

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${overDark ? 'nav--over-dark' : ''}`}>
      <motion.div
        className="nav-shell"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/" className="brand" aria-label="Make My Events — Home">
          <img className="brand-logo" src="/logo-full-sm.webp" alt="Make My Events" width="480" height="178" />
        </Link>

        <nav className="nav-links" onMouseLeave={() => setHover(null)}>
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={current === l.to ? 'active' : ''}
              onMouseEnter={() => setHover(l.to)}
            >
              {pillOn === l.to && (
                <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
              )}
              <span>{l.label}</span>
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <a href={`tel:${BUSINESS.phones[0]}`} className="btn btn-gold btn-sm nav-cta">Call Now</a>
        </div>

        <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span /><span />
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {LINKS.map((l, i) => (
              <motion.div key={l.to} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06 }}>
                <Link to={l.to} onClick={() => setOpen(false)}>
                  <small>{String(i + 1).padStart(2, '0')}</small>{l.label}
                </Link>
              </motion.div>
            ))}
            <a href={`tel:${BUSINESS.phones[0]}`} className="btn btn-gold">Call {BUSINESS.phones[0]}</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
