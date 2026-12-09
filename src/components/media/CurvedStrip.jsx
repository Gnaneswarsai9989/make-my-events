import { useEffect, useMemo, useRef } from 'react'

/**
 * Endless auto-scrolling strip bent into a "U": cards near the edges turn inward and come closer.
 * Never stops: keeps gliding on hover and even while dragging (drag just nudges it). Click opens the item.
 */
export default function CurvedStrip({ items, onOpen, speed = 42, reverse = false, className = '' }) {
  const wrap = useRef(null)
  const track = useRef(null)
  const st = useRef({ x: 0, drag: null, moved: false })

  // one "set" must be wide enough to fill the screen; two sets give a seamless loop
  const set = useMemo(() => {
    if (!items.length) return []
    const reps = Math.max(1, Math.ceil(12 / items.length))
    return Array.from({ length: reps }, () => items).flat()
  }, [items])
  const list = useMemo(() => [...set, ...set], [set])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf
    let last = performance.now()
    const tick = (now) => {
      const dt = Math.min(64, now - last)
      last = now
      const s = st.current
      const el = track.current
      const w = wrap.current
      if (el && w && el.children.length > 1) {
        const cards = el.children
        const cardW = cards[0].offsetWidth
        const step = cards[1].offsetLeft - cards[0].offsetLeft
        const setW = step * set.length
        if (!reduce) s.x -= ((reverse ? -1 : 1) * speed * dt) / 1000
        if (s.x <= -setW) s.x += setW
        if (s.x > 0) s.x -= setW
        el.style.transform = `translate3d(${s.x}px,0,0)`
        const vw = w.clientWidth
        const half = vw / 2
        for (let i = 0; i < cards.length; i++) {
          const center = i * step + cardW / 2 + s.x
          if (center < -cardW * 1.5 || center > vw + cardW * 1.5) continue
          const n = Math.max(-1.25, Math.min(1.25, (center - half) / half))
          const z = Math.pow(Math.abs(n), 1.7) * 170
          cards[i].style.transform = `translateZ(${z.toFixed(1)}px) rotateY(${(-n * 32).toFixed(2)}deg)`
          cards[i].style.opacity = Math.abs(n) > 1.15 ? '0.35' : '1'
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [set.length, speed, reverse])

  const onDown = (e) => {
    const s = st.current
    s.drag = { x0: e.clientX, last: e.clientX }
    s.moved = false
    const move = (ev) => {
      if (Math.abs(ev.clientX - s.drag.x0) > 6) s.moved = true
      s.x += ev.clientX - s.drag.last // add the drag on top of the running auto-scroll
      s.drag.last = ev.clientX
    }
    const up = () => {
      s.drag = null
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  return (
    <div
      className={`curve ${className}`}
      ref={wrap}
      onPointerDown={onDown}
    >
      <div className="curve-track" ref={track}>
        {list.map((m, i) => (
          <button
            key={`${m.key}-${i}`}
            className={`curve-card media-card media-card--${m.type}`}
            onClick={() => { if (!st.current.moved) onOpen(items.indexOf(m)) }}
            aria-label={m.caption || 'Open'}
          >
            <img src={m.thumb(640)} alt={m.caption || ''} loading="lazy" draggable="false" />
            {m.type === 'video' && <span className="mc-play" aria-hidden><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg></span>}
            {m.caption && <span className="mc-cap">{m.caption}</span>}
          </button>
        ))}
      </div>
    </div>
  )
}
