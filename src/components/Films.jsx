import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { STOCK_VIDEOS } from '../media'
import Lightbox from './Lightbox'

/**
 * "Our Films" — every video uploaded from /admin (newest first).
 * Until a video is uploaded, sample films are shown so the section never looks empty.
 * Cards auto-play silently while on screen; tapping opens the film with sound.
 */
export default function Films({ images = [] }) {
  const uploaded = images.filter((m) => m.type === 'video')
  const films = uploaded.length ? uploaded : STOCK_VIDEOS
  const [open, setOpen] = useState(-1)
  const rail = useRef(null)
  const scroll = (d) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.7, behavior: 'smooth' })

  return (
    <section className="section films">
      <div className="films-glow" aria-hidden />
      <div className="container films-head">
        <div>
          <span className="kicker">Our Films</span>
          <h2 className="h2">Watch the <em>celebrations</em> come alive</h2>
        </div>
        <div className="films-nav">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous">←</button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next">→</button>
        </div>
      </div>
      <div className="films-rail" ref={rail}>
        {films.map((m, i) => (
          <FilmCard key={m.key} m={m} i={i} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {createPortal(<Lightbox images={films} index={open} setIndex={setOpen} />, document.body)}
    </section>
  )
}

function FilmCard({ m, i, onOpen }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.55 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  const portrait = m.height > m.width
  return (
    <motion.button type="button" className={`film-card ${portrait ? 'film-card--tall' : ''}`} onClick={onOpen}
      initial={{ opacity: 0, y: 50, rotateY: -12 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      aria-label={m.caption || 'Play film'}>
      <video ref={ref} src={m.src} poster={m.poster} muted loop playsInline preload="none" />
      <span className="film-play" aria-hidden><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg></span>
      {m.caption && <span className="film-cap">{m.caption}</span>}
    </motion.button>
  )
}
