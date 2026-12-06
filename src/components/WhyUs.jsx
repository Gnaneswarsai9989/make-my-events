import { motion } from 'framer-motion'
import { WHY_US } from '../data'
import SectionTitle from './SectionTitle'

/** Numbered feature grid. Also reused for other step lists via props. */
export default function WhyUs({ items = WHY_US, kicker = 'Why choose us', title = 'The Make My Events <em>difference</em>', sub }) {
  return (
    <section className="section why">
      <div className="container">
        <SectionTitle kicker={kicker} title={title} sub={sub} />
        <div className="why-grid">
          {items.map((w, i) => (
            <motion.div key={w.t} className="why-card glass"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <span className="why-n">{w.n || String(i + 1).padStart(2, '0')}</span>
              <h3>{w.t}</h3>
              <p>{w.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
