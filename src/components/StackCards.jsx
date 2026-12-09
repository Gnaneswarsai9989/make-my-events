import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SERVICES } from '../data'
import { waLink } from '../config'
import SectionTitle from './SectionTitle'

/** Featured services as cards that stack in 3D as you scroll (sticky + scale/tilt) */
export default function StackCards({ covers = {} }) {
  const list = SERVICES.filter((s) => s.featured)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section className="section stack-section">
      <div className="container">
        <SectionTitle kicker="Exceptional Range" title="Specialised <em>Services</em>"
          sub="From grand décor to traditional rituals — every part of your celebration, handled with care." />
        <div className="stack" ref={ref}>
          {list.map((s, i) => (
            <StackCard key={s.id} s={s} i={i} n={list.length} progress={scrollYProgress} cover={covers[s.id]} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StackCard({ s, i, n, progress, cover }) {
  const start = i / n
  const scale = useTransform(progress, [start, 1], [1, 1 - (n - 1 - i) * 0.045])
  const rotateX = useTransform(progress, [start, Math.min(1, start + 1 / n)], [0, i === n - 1 ? 0 : 6])
  const dim = useTransform(progress, [start, 1], [1, i === n - 1 ? 1 : 0.82])
  return (
    <div className="stack-slot" style={{ '--i': i }}>
      <motion.article className="stack-card" style={{ scale, rotateX, transformPerspective: 1400, filter: useTransform(dim, (d) => `brightness(${d})`) }}>
        <div className="sc-media">
          <img src={cover || s.image(1000)} alt={s.title} loading="lazy" />
        </div>
        <div className="sc-body">
          <div className="sc-top">
            <span className="sc-icon">{s.icon}</span>
            <span className="sc-tag">{s.tag}</span>
          </div>
          <h3>{s.title}</h3>
          <p>{s.blurb}</p>
          <a href={waLink(`Hi! I'm interested in ${s.title}.`)} target="_blank" rel="noreferrer" className="link-arrow">Enquire now <span>→</span></a>
          <span className="sc-num">{String(i + 1).padStart(2, '0')}</span>
        </div>
      </motion.article>
    </div>
  )
}
