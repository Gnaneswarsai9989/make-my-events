import { motion } from 'framer-motion'
import { SERVICES } from '../data'
import { waLink } from '../config'
import TiltCard from './TiltCard'

/** All services as tilt cards (Services page) */
export default function ServiceGrid({ covers = {} }) {
  return (
    <section className="section section--tight">
      <div className="container svc-grid">
        {SERVICES.map((s, i) => (
          <motion.div key={s.id} id={s.id} className="svc-anchor"
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}>
            <TiltCard className="svc-card" max={7}>
              <div className="svc-media">
                <img src={covers[s.id] || s.image(800)} alt={s.title} loading="lazy" />
                <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="svc-body">
                <span className="sc-tag">{s.tag}</span>
                <h3><span>{s.icon}</span> {s.title}</h3>
                <p>{s.blurb}</p>
                <a href={waLink(`Hi! I'm interested in ${s.title}.`)} target="_blank" rel="noreferrer" className="link-arrow">Enquire <span>→</span></a>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
