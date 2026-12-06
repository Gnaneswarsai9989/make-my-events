import { TESTIMONIALS } from '../data'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

/** Renders only when real reviews are added to TESTIMONIALS in data.js */
export default function Testimonials() {
  if (!TESTIMONIALS.length) return null
  return (
    <section className="section">
      <div className="container">
        <SectionTitle kicker="Kind words" title="What families <em>say</em>" />
        <div className="quote-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name + i} className="quote glass" delay={i * 0.08}>
              <span className="quote-mark">“</span>
              <p>{t.text}</p>
              <footer><b>{t.name}</b>{t.event && <small>{t.event}</small>}</footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
