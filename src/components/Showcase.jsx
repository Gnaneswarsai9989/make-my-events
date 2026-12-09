import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from './SectionTitle'
import CurvedStrip from './media/CurvedStrip'
import Lightbox from './Lightbox'
import Reveal from './Reveal'

/** Home-page moments strip (U-shaped 3D auto-scroll) */
export default function Showcase({ media }) {
  const [open, setOpen] = useState(-1)
  const items = media.slice(0, 24)
  const second = [...items].reverse() // second row: same moments, reversed order, opposite direction
  if (!items.length) return null
  return (
    <section className="section showcase">
      <div className="container">
        <SectionTitle kicker="Gallery" title="Moments we've <em>crafted</em>" />
      </div>
      <CurvedStrip items={items} onOpen={setOpen} className="curve--top" />
      <CurvedStrip items={second} onOpen={(i) => setOpen(i < 0 ? -1 : items.length - 1 - i)} reverse speed={36} className="curve--bottom" />
      <Reveal className="center"><Link to="/gallery" className="btn btn-glass">View full gallery →</Link></Reveal>
      <Lightbox images={items} index={open} setIndex={setOpen} />
    </section>
  )
}
