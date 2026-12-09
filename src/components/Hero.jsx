import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { BUSINESS, waLink, fmtPhone } from '../config'
import { HERO_VIDEO } from '../media'

const ease = [0.22, 1, 0.36, 1]
const up = (d) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 1, ease } })

/* soft floating petals — pure CSS 3D, very light */
const PETALS = [
  { l: '8%', t: '22%', s: 54, d: 0 }, { l: '86%', t: '14%', s: 70, d: 1.2 }, { l: '74%', t: '62%', s: 46, d: 2.1 },
  { l: '16%', t: '70%', s: 38, d: 0.6 }, { l: '52%', t: '10%', s: 30, d: 1.8 }, { l: '92%', t: '80%', s: 34, d: 2.8 },
  { l: '34%', t: '84%', s: 26, d: 3.2 },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 140])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const petalsY = useTransform(scrollYProgress, [0, 1], [0, -220])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero-media" style={{ scale }}>
        <video src={HERO_VIDEO.src} poster={HERO_VIDEO.poster} autoPlay muted loop playsInline preload="auto" />
      </motion.div>
      <div className="hero-veil" />
      <motion.div className="petals" style={{ y: petalsY }} aria-hidden>
        {PETALS.map((p, i) => (
          <i key={i} style={{ left: p.l, top: p.t, width: p.s, height: p.s, animationDelay: `${p.d}s` }} />
        ))}
      </motion.div>

      <motion.div className="container hero-content" style={{ y, opacity: fade }}>
        <motion.span className="hero-kicker" {...up(1.3)}>Event Planners & Decorators · {BUSINESS.city}</motion.span>
        <motion.h1 className="hero-title" {...up(1.4)}>
          Design. Celebrate.<br /><em>Cherish Forever.</em>
        </motion.h1>
        <motion.p className="hero-sub" {...up(1.55)}>
          Weddings, receptions, sangeeth, haldi, saree functions and every celebration in between —
          designed, decorated and delivered by one dedicated team.
        </motion.p>
        <motion.div className="hero-cta" {...up(1.7)}>
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn-gold">Plan Your Event</a>
        </motion.div>
        <motion.p className="hero-call" {...up(1.8)}>
          or call {BUSINESS.callPhones.map((p, i) => (
            <span key={p}>{i > 0 && ' · '}<a href={`tel:+91${p}`}><b>+91 {fmtPhone(p)}</b></a></span>
          ))}
        </motion.p>
      </motion.div>
      <motion.span className="hero-line" aria-hidden initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 2, duration: 1 }} />
    </section>
  )
}
