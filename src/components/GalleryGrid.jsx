import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { catLabel } from '../data'
import Lightbox from './Lightbox'

/** Video tile: shows the poster, plays silently while hovered */
function VideoThumb({ item }) {
  const ref = useRef(null)
  const play = () => ref.current?.play().catch(() => {})
  const stop = () => { if (ref.current) { ref.current.pause(); ref.current.currentTime = 0 } }
  return (
    <div className="vthumb" onMouseEnter={play} onMouseLeave={stop}>
      <video ref={ref} src={item.src} poster={item.thumb(900)} muted loop playsInline preload="none" />
      <span className="play-badge" aria-hidden><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg></span>
    </div>
  )
}

/**
 * items: shared media shape ({ key, type, thumb(w), ... })
 * variant: 'masonry' (photos / mixed) or 'films' (16:9 feature grid)
 */
export default function GalleryGrid({ images: items, limit, variant = 'masonry' }) {
  const [open, setOpen] = useState(-1)
  const list = limit ? items.slice(0, limit) : items
  return (
    <>
      <motion.div layout className={variant === 'films' ? 'film-grid' : 'masonry'}>
        <AnimatePresence mode="popLayout">
          {list.map((item, i) => (
            <motion.figure
              layout
              key={item.key}
              className={`media-item media-item--${item.type}`}
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: Math.min(i, 10) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setOpen(i)}
            >
              {item.type === 'video' ? (
                <VideoThumb item={item} />
              ) : (
                <img src={item.thumb(800)} alt={item.caption || catLabel(item.category)} loading="lazy"
                  style={{ aspectRatio: item.width && item.height ? `${item.width}/${item.height}` : undefined }} />
              )}
              <figcaption>
                <small>{item.type === 'video' ? 'Film · ' : ''}{catLabel(item.category)}</small>
                {item.caption && <span>{item.caption}</span>}
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>
      <Lightbox images={list} index={open} setIndex={setOpen} />
    </>
  )
}
