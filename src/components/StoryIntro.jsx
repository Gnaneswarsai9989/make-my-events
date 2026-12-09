import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ABOUT, SERVICES } from '../data'
import Reveal from './Reveal'

const STATS = [
  { n: `${SERVICES.length}`, l: 'Event services' },
  { n: '100%', l: 'Custom designs' },
  { n: '24/7', l: 'WhatsApp support' },
]

export default function StoryIntro() {
  return (
    <section className="section story">
      <div className="container center">
        <Reveal>
          <span className="kicker">Our Story</span>
          <h2 className="h2">Crafting beautiful celebrations<br /><em>with heart & detail</em></h2>
          <p className="story-text">{ABOUT.intro}</p>
        </Reveal>
        <div className="stat-row">
          {STATS.map((s, i) => (
            <motion.div key={s.l} className="stat-card"
              initial={{ opacity: 0, y: 30, rotateX: 25 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 800 }}>
              <b>{s.n}</b><span>{s.l}</span>
            </motion.div>
          ))}
        </div>
        <Reveal><Link to="/about" className="link-arrow mt-s">Read our story <span>→</span></Link></Reveal>
      </div>
    </section>
  )
}
