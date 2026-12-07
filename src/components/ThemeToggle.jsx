import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const KEY = 'mme_theme'
const current = () => document.documentElement.dataset.theme || 'light'

/** Glass pill switch: dark (midnight & gold) ↔ light (ivory & gold). Choice is remembered. */
export default function ThemeToggle({ className = '' }) {
  const [theme, setTheme] = useState(current)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f7f5fb' : '#0a0910')
    try { localStorage.setItem(KEY, theme) } catch { /* ignore */ }
  }, [theme])

  const light = theme === 'light'
  return (
    <button
      type="button"
      className={`theme-toggle ${light ? 'is-light' : ''} ${className}`}
      onClick={() => {
        const root = document.documentElement
        root.classList.add('theme-anim')
        setTimeout(() => root.classList.remove('theme-anim'), 650)
        setTheme(light ? 'dark' : 'light')
      }}
      aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      title={light ? 'Dark theme' : 'Light theme'}
    >
      <span className="tt-icon tt-moon" aria-hidden>
        <svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
      </span>
      <span className="tt-icon tt-sun" aria-hidden>
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
      </span>
      <motion.span className="tt-knob" layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} />
    </button>
  )
}
