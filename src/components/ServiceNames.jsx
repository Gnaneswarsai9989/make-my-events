import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { SERVICES } from '../data'
import { STOCK_MEDIA } from '../media'
import SectionTitle from './SectionTitle'
import Lightbox from './Lightbox'
import { waLink } from '../config'

/** Photos for one service: your uploads first, then default stock, then the service cover */
function photosFor(s, media) {
  const seen = new Set()
  const out = []
  const add = (m) => { if (m && !seen.has(m.key)) { seen.add(m.key); out.push(m) } }
  media.filter((m) => m.category === s.id).forEach(add)
  STOCK_MEDIA.filter((m) => m.category === s.id).forEach(add)
  add({ key: `cover-${s.id}`, type: 'image', category: s.id, caption: s.title, thumb: s.image, full: s.image(1800) })
  return out
}

/**
 * Big elegant list of every service.
 * Hover (desktop): floating preview follows the cursor. Click: opens an auto-scrolling photo reel below the name.
 */
export default function ServiceNames({ covers = {}, media = [] }) {
  const [hover, setHover] = useState(null)
  const [open, setOpen] = useState(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 24 })
  const sy = useSpring(y, { stiffness: 220, damping: 24 })
  const cur = hover !== open ? SERVICES.find((s) => s.id === hover) : null

  return (
    <section className="section names" onMouseMove={(e) => { x.set(e.clientX); y.set(e.clientY) }}>
      <div className="container">
        <SectionTitle kicker="Premium Offerings" title="Exceptional <em>Experiences</em>" sub="Tap any service to see our work." />
      </div>
      <ul className="names-list" onMouseLeave={() => setHover(null)}>
        {SERVICES.map((s, i) => (
          <motion.li key={s.id}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.6, delay: (i % 6) * 0.04 }}>
            <button type="button" aria-expanded={open === s.id}
              onMouseEnter={() => setHover(s.id)}
              onClick={() => setOpen(open === s.id ? null : s.id)}
              className={`names-row ${hover === s.id || open === s.id ? 'is-on' : ''}`}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              <span>{s.title}</span>
              <i aria-hidden className={open === s.id ? 'is-open' : ''}>+</i>
            </button>
            <AnimatePresence initial={false}>
              {open === s.id && <ServiceReel s={s} cover={covers[s.id]} media={media} />}
            </AnimatePresence>
          </motion.li>
        ))}
      </ul>
      <AnimatePresence>
        {cur && (
          <motion.div className="names-preview" style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.7, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: -4 }} exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.3 }}>
            <img key={cur.id} src={covers[cur.id] || cur.image(520)} alt="" />
            <span>{cur.tag}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function ServiceReel({ s, media }) {
  const [lb, setLb] = useState(-1)
  const photos = useMemo(() => photosFor(s, media), [s, media])
  // repeat so one half of the track is always wider than the screen, then double it for a seamless loop
  const half = useMemo(() => {
    const reps = Math.max(1, Math.ceil(8 / photos.length))
    return Array.from({ length: reps }, () => photos).flat()
  }, [photos])

  return (
    <motion.div className="names-panel"
      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      <div className="names-reel" style={{ '--dur': `${half.length * 4.5}s` }}>
        <div className="names-reel-track">
          {[...half, ...half].map((m, i) => (
            <button type="button" key={`${m.key}-${i}`} className="names-reel-card" onClick={() => setLb(photos.indexOf(m))}
              aria-label={m.caption || s.title}>
              <img src={m.thumb(560)} alt={m.caption || s.title} loading="lazy" draggable="false" />
              {m.type === 'video' && <span className="mc-play" aria-hidden><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg></span>}
            </button>
          ))}
        </div>
      </div>
      <div className="names-panel-foot container">
        <p>{s.blurb}</p>
        <div>
          <a href={waLink(`Hi! I'm interested in ${s.title}.`)} target="_blank" rel="noreferrer" className="btn btn-gold btn-sm">Enquire now</a>
          <Link to={`/services#${s.id}`} className="link-arrow">Details <span>→</span></Link>
        </div>
      </div>
      {createPortal(<Lightbox images={photos} index={lb} setIndex={setLb} />, document.body)}
    </motion.div>
  )
}
