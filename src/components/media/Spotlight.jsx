import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { catLabel } from '../../data'

const DURATION = 5500

/** Cinematic auto slideshow with Ken Burns zoom, progress bar and thumbnail strip */
export default function Spotlight({ items, onOpen }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const strip = useRef(null)
  const n = items.length
  const idx = i < n ? i : 0
  const cur = items[idx]

  useEffect(() => {
    if (paused || n < 2) return
    const t = setTimeout(() => setI((v) => (v + 1) % n), cur?.type === 'video' ? DURATION * 1.6 : DURATION)
    return () => clearTimeout(t)
  }, [idx, paused, n, cur])

  useEffect(() => {
    const el = strip.current?.children[idx]
    if (el && strip.current) {
      const s = strip.current
      s.scrollTo({ left: el.offsetLeft - s.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
    }
  }, [idx])

  if (!cur) return null
  const go = (d) => setI((idx + d + n) % n)

  return (
    <div className="spot" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="spot-stage">
        <AnimatePresence initial={false}>
          <motion.div key={cur.key} className="spot-slide"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1, ease: 'easeInOut' }}>
            {cur.type === 'video'
              ? <video src={cur.src} poster={cur.poster} autoPlay muted loop playsInline />
              : <img className="kenburns" src={cur.thumb(1600)} alt={cur.caption || ''} />}
          </motion.div>
        </AnimatePresence>
        <div className="spot-veil" />
        <motion.div key={`info-${cur.key}`} className="spot-info"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>
          <small>{cur.type === 'video' ? 'Film · ' : ''}{catLabel(cur.category)}</small>
          <h3>{cur.caption || catLabel(cur.category)}</h3>
          <button className="btn btn-glass btn-sm" onClick={() => onOpen(idx)}>View full ↗</button>
        </motion.div>
        <span className="spot-count">{String(idx + 1).padStart(2, '0')} <i>/ {String(n).padStart(2, '0')}</i></span>
        {n > 1 && <>
          <button className="spot-nav spot-prev" onClick={() => go(-1)} aria-label="Previous">‹</button>
          <button className="spot-nav spot-next" onClick={() => go(1)} aria-label="Next">›</button>
          <div className="spot-progress">
            <span key={`${cur.key}-${idx}`} style={{ animationDuration: `${cur.type === 'video' ? DURATION * 1.6 : DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }} />
          </div>
        </>}
      </div>
      {n > 1 && (
        <div className="spot-thumbs" ref={strip}>
          {items.map((m, k) => (
            <button key={m.key} className={k === idx ? 'is-active' : ''} onClick={() => setI(k)} aria-label={`Show ${k + 1}`}>
              <img src={m.thumb(240)} alt="" loading="lazy" />
              {m.type === 'video' && <span>▶</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
