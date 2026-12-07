import { useMemo } from 'react'

const fill = (row, min = 8) => {
  if (!row.length) return []
  const reps = Math.max(1, Math.ceil(min / row.length))
  return Array.from({ length: reps }, () => row).flat()
}

/** Two endless rows gliding in opposite directions; cards keep each photo's natural shape */
export default function Reel({ items, onOpen }) {
  const rows = useMemo(() => {
    const a = items.filter((_, i) => i % 2 === 0)
    const b = items.filter((_, i) => i % 2 === 1)
    return [fill(a.length ? a : items), fill(b.length ? b : items)]
  }, [items])

  return (
    <div className="reel">
      {rows.map((row, r) => (
        <div key={r} className={`reel-row ${r ? 'reel-row--rev' : ''}`} style={{ '--dur': `${Math.max(30, row.length * 5)}s` }}>
          <div className="reel-track">
            {[...row, ...row].map((m, i) => {
              const ratio = m.width && m.height ? Math.min(1.8, Math.max(0.62, m.width / m.height)) : 1.4
              return (
                <button key={`${m.key}-${i}`} className={`reel-card media-card media-card--${m.type}`} style={{ aspectRatio: ratio }}
                  onClick={() => onOpen(items.indexOf(m))} aria-label={m.caption || 'Open'}>
                  <img src={m.thumb(560)} alt={m.caption || ''} loading="lazy" draggable="false" />
                  {m.type === 'video' && <span className="mc-play" aria-hidden><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg></span>}
                  {m.caption && <span className="mc-cap">{m.caption}</span>}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
