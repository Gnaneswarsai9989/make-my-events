import { motion } from 'framer-motion'
import { PROCESS } from '../data'
import SectionTitle from './SectionTitle'

export default function Process({ items = PROCESS, kicker = 'How it works', title = 'From idea to <em>celebration</em>' }) {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle kicker={kicker} title={title} />
        <div className="process">
          <motion.div className="process-line" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
          {items.map((p, i) => (
            <motion.div key={p.n} className="process-step"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.2 }}>
              <span className="process-num">{p.n}</span>
              <h4>{p.t}</h4>
              <p className="muted">{p.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
