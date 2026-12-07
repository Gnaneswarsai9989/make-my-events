import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BUSINESS, waLink } from '../config'
import { HERO_VIDEO } from '../media'

const STATS = [
  { n: '7', l: 'Event services' },
  { n: '8+', l: 'Signature themes' },
  { n: '100%', l: 'Custom designs' },
  { n: '24/7', l: 'WhatsApp support' },
]
const ease = [0.22, 1, 0.36, 1]
const up = (d) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.9, ease } })

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero-media" style={{ scale }}>
        <video className="hero-video" src={HERO_VIDEO.src} poster={HERO_VIDEO.poster} autoPlay muted loop playsInline preload="auto" />
      </motion.div>
      <div className="hero-veil" />

      <motion.div className="container hero-inner" style={{ y }}>
        <div className="hero-copy">
          <motion.span className="eyebrow" {...up(1.8)}><i /> Event planners & decorators · {BUSINESS.city}</motion.span>
          <motion.h1 className="hero-title" {...up(1.9)}>
            Design. <span className="gold-text">Celebrate.</span><br />Cherish.
          </motion.h1>
          <motion.p className="hero-sub" {...up(2.05)}>
            Weddings, surprise celebrations, pooja décor, plate decorations and theme-based
            saree-function alankaram — designed, decorated and delivered by one dedicated team.
          </motion.p>
          <motion.div className="hero-cta" {...up(2.2)}>
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn-gold">Plan My Event</a>
            <Link to="/services" className="btn btn-glass">Explore Services</Link>
          </motion.div>
          <motion.a className="hero-call" href={`tel:${BUSINESS.phones[0]}`} {...up(2.35)}>
            <span className="hc-icon" aria-hidden>
              <svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
            </span>
            <span><small>Call or WhatsApp</small><b>+91 {BUSINESS.phones[0].replace(/(\d{5})(\d{5})/, '$1 $2')}</b></span>
          </motion.a>
        </div>
      </motion.div>

      <motion.div className="container hero-stats-wrap" {...up(2.5)}>
        <ul className="hero-stats">
          {STATS.map((s) => (
            <li key={s.l}><b>{s.n}</b><span>{s.l}</span></li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
