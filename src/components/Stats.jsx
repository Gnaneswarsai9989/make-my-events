import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

// Edit these numbers to match your real track record
const STATS = [
  { n: 7, s: '', l: 'Service categories' },
  { n: 8, s: '+', l: 'Saree-function themes' },
  { n: 100, s: '%', l: 'Custom designs' },
  { n: 24, s: '/7', l: 'WhatsApp support' },
]

function Counter({ to, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start
    const step = (ts) => {
      start ??= ts
      const p = Math.min((ts - start) / 1600, 1)
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="container stats-grid">
        {STATS.map((s) => (
          <div key={s.l} className="stat">
            <b><Counter to={s.n} suffix={s.s} /></b>
            <span>{s.l}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
