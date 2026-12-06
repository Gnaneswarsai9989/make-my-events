import Reveal from './Reveal'

export default function SectionTitle({ kicker, title, sub, center = true }) {
  return (
    <Reveal className={`section-title ${center ? 'center' : ''}`} tilt>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2 dangerouslySetInnerHTML={{ __html: title }} />
      {sub && <p className="muted">{sub}</p>}
    </Reveal>
  )
}
