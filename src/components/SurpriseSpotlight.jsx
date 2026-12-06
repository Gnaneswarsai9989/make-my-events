import { motion } from 'framer-motion'
import { SURPRISE_IDEAS } from '../data'
import { waLink } from '../config'
import { SURPRISE_VIDEO } from '../media'
import Reveal from './Reveal'

export default function SurpriseSpotlight() {
  return (
    <section className="section surprise" id="surprise">
      <div className="surprise-orb" />
      <div className="container surprise-grid">
        <Reveal className="surprise-copy">
          <span className="badge-new badge-new--lg">✦ Newly launched</span>
          <h2>Surprise <em>events</em> that leave them speechless</h2>
          <p className="muted">
            Birthdays, anniversaries, proposals or a simple “I love you” — tell us who, when and where.
            We plan it secretly, set it up perfectly and step away just before the big reveal.
          </p>
          <div className="surprise-film glass">
            <video src={SURPRISE_VIDEO.src} poster={SURPRISE_VIDEO.poster} autoPlay muted loop playsInline preload="metadata" />
            <span className="film-tag">● Live décor</span>
          </div>
          <a href={waLink('Hi! I want to plan a surprise event.')} target="_blank" rel="noreferrer" className="btn btn-gold">Plan a Surprise</a>
        </Reveal>
        <div className="surprise-cards">
          {SURPRISE_IDEAS.map((s, i) => (
            <motion.div
              key={s.t}
              className="gift-card glass"
              initial={{ opacity: 0, rotateX: -60, y: 40 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              style={{ transformPerspective: 800 }}
            >
              <span className="gift-num">{String(i + 1).padStart(2, '0')}</span>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
