import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { SERVICES } from '../data'
import { waLink } from '../config'
import SectionTitle from './SectionTitle'

/**
 * Featured services as a horizontal 3D deck: while you scroll down, the section stays pinned and
 * each card slides in from the right and lands on top; earlier cards recede (scale, tilt, dim) to the left.
 * Swiping/dragging sideways, the arrows or the dots also move between cards.
 */
export default function StackCards({ covers = {} }) {
  const list = SERVICES.filter((s) => s.featured)
  const n = list.length
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(n - 1, Math.round(v * (n - 1)))))

  // swipe / drag sideways (or tap a dot) → scroll the page to that card, so both gestures move the deck
  const goTo = (idx) => {
    const el = ref.current
    if (!el) return
    const i = Math.max(0, Math.min(n - 1, idx))
    const top = el.getBoundingClientRect().top + window.scrollY
    const travel = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + (travel * i) / (n - 1) + 2, behavior: 'smooth' })
  }
  const drag = useRef(null)
  const onDown = (e) => { drag.current = { x: e.clientX, y: e.clientY } }
  const onUp = (e) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goTo(active + (dx < 0 ? 1 : -1))
  }

  return (
    <section className="section stack-section hstack" ref={ref} style={{ height: `${n * 75 + 40}vh` }}>
      <div className="hstack-sticky">
        <div className="container">
          <SectionTitle kicker="Exceptional Range" title="Specialised <em>Services</em>" />
        </div>
        <div className="hstack-deck" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { drag.current = null }}>
          {list.map((s, i) => (
            <HCard key={s.id} s={s} i={i} n={n} p={scrollYProgress} cover={covers[s.id]} />
          ))}
        </div>
        <div className="hstack-progress">
          <button type="button" className="hstack-arrow" onClick={() => goTo(active - 1)} aria-label="Previous service">←</button>
          <span>{String(active + 1).padStart(2, '0')}</span>
          <div className="hstack-dots">{list.map((s, i) => (
            <button type="button" key={s.id} className={i === active ? 'on' : ''} onClick={() => goTo(i)} aria-label={`Show ${s.title}`} />
          ))}</div>
          <span>{String(n).padStart(2, '0')}</span>
          <button type="button" className="hstack-arrow" onClick={() => goTo(active + 1)} aria-label="Next service">→</button>
        </div>
      </div>
    </section>
  )
}

function HCard({ s, i, n, p, cover }) {
  const seg = 1 / (n - 1)
  const inStart = Math.max(0, (i - 1) * seg)
  const landed = i * seg
  // entry: slide in from the right with a slight 3D swing
  const enterX = useTransform(p, [inStart, landed], i === 0 ? ['0vw', '0vw'] : ['110vw', '0vw'])
  const enterRot = useTransform(p, [inStart, landed], i === 0 ? [0, 0] : [-18, 0])
  // after landing: recede left behind the next cards
  const depth = n - 1 - i
  const scale = useTransform(p, [landed, 1], [1, 1 - depth * 0.05])
  const shiftX = useTransform(p, [landed, 1], ['0vw', `${-depth * 2.4}vw`])
  const tilt = useTransform(p, [landed, Math.min(1, landed + seg)], [0, depth ? 7 : 0])
  const bright = useTransform(p, [landed, 1], [1, depth ? 0.8 : 1])
  const filter = useTransform(bright, (b) => `brightness(${b})`)

  return (
    <motion.div className="hcard-slot" style={{ x: enterX, rotateY: enterRot, zIndex: i + 1 }}>
      <motion.article className="stack-card" style={{ scale, x: shiftX, rotateY: tilt, filter, transformPerspective: 1600 }}>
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
    </motion.div>
  )
}
