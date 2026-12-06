import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SERVICES } from '../data'
import { waLink } from '../config'
import { SERVICE_COVERS } from '../media'
import SectionTitle from './SectionTitle'
import TiltCard from './TiltCard'

export default function Services({ images = [], limit, showTitle = true, showAll = false }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES
  // newest uploaded photo of a category becomes its cover; otherwise the default visual
  const coverFor = (id) => images.find((i) => i.category === id && i.type === 'image')?.thumb(800) || SERVICE_COVERS[id]?.(800)
  return (
    <section className="section" id="services">
      <div className="container">
        {showTitle && <SectionTitle kicker="What we do" title="Every occasion, <em>beautifully</em> styled" sub="From intimate surprises to grand weddings — we design, decorate and deliver the full experience." />}
        <div className="services-grid">
          {list.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="service-card" max={8} style={{ '--hue': s.hue }}>
                <div className="service-cover">
                  <img src={coverFor(s.id)} alt={s.title} loading="lazy" />
                  <span className="service-icon">{s.icon}</span>
                  <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                {s.isNew && <span className="badge-new">New</span>}
                <div className="service-body">
                  <small className="telugu">{s.telugu}</small>
                  <h3>{s.title}</h3>
                  <p>{s.blurb}</p>
                  <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <a className="link-arrow" href={waLink(`Hi! I'm interested in ${s.title}.`)} target="_blank" rel="noreferrer">Enquire <span>→</span></a>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
        {showAll && <div className="center mt"><Link to="/services" className="btn btn-glass">View all services →</Link></div>}
      </div>
    </section>
  )
}
