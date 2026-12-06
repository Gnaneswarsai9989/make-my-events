import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { catLabel } from '../data'

export default function Lightbox({ images, index, setIndex }) {
  const open = index >= 0
  const item = images[index]
  const go = (d) => setIndex((index + d + images.length) % images.length)

  useEffect(() => {
    if (!open) return
    const key = (e) => {
      if (e.key === 'Escape') setIndex(-1)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  })

  const anim = {
    initial: { scale: 0.9, opacity: 0, y: 20 },
    animate: { scale: 1, opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    onClick: (e) => e.stopPropagation(),
  }

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIndex(-1)}>
          {item.type === 'video' ? (
            <motion.video key={item.key} className="lb-media" src={item.src} poster={item.poster} controls autoPlay playsInline {...anim} />
          ) : (
            <motion.img key={item.key} className="lb-media" src={item.full} alt={item.caption} {...anim} />
          )}
          <p className="lb-caption">
            <small>{catLabel(item.category)}</small>
            {item.caption && <span>{item.caption}</span>}
            <em className="lb-count">{index + 1} / {images.length}</em>
          </p>
          {images.length > 1 && <>
            <button className="lb-btn lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1) }}>‹</button>
            <button className="lb-btn lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1) }}>›</button>
          </>}
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setIndex(-1)}>✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
