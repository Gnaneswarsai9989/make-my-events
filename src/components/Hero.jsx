import { lazy, Suspense, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BUSINESS, waLink } from '../config'
import { HERO_VIDEO } from '../media'

const Hero3D = lazy(() => import('./Hero3D'))
const words = ['Design.', 'Celebrate.', 'Cherish.']
const CHIPS = ['Weddings', 'Surprise Events', 'Pooja Décor', 'Saree Functions', 'Flower Jewellery']

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 180])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero-media" style={{ scale }}>
        <video className="hero-video" src={HERO_VIDEO.src} poster={HERO_VIDEO.poster} autoPlay muted loop playsInline preload="auto" />
      </motion.div>
      <div className="hero-veil" />
      <Suspense fallback={null}><Hero3D /></Suspense>

      <motion.div className="hero-content container" style={{ y, opacity }}>
        <motion.span className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 }}>
          <i /> Premium Event Planners · {BUSINESS.city} <i />
        </motion.span>
        <h1 className="hero-title">
          {words.map((w, i) => (
            <span className="line" key={w}>
              <motion.span
                initial={{ y: '110%', rotateX: -70, opacity: 0 }}
                animate={{ y: 0, rotateX: 0, opacity: 1 }}
                transition={{ delay: 1.9 + i * 0.16, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className={i === 1 ? 'gold-text' : ''}
              >{w}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }}>
          Weddings, surprise celebrations, pooja décor, plate decorations and theme-based
          saree-function alankaram — crafted to turn your moments into memories.
        </motion.p>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6 }}>
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn-gold">Plan My Event</a>
          <Link to="/#showcase" className="btn btn-glass"><span className="play-dot" /> Watch Our Films</Link>
        </motion.div>
        <motion.ul className="hero-chips" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.85 }}>
          {CHIPS.map((c) => <li key={c}>{c}</li>)}
        </motion.ul>
      </motion.div>

      <motion.div className="scroll-cue" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}>
        <span /> Scroll
      </motion.div>
    </section>
  )
}
