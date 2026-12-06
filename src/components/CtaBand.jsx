import { Link } from 'react-router-dom'
import { BUSINESS, waLink } from '../config'
import Reveal from './Reveal'

export default function CtaBand({
  title = 'Planning a celebration? Let’s make it <em>unforgettable</em>.',
  sub = 'Share your date and idea — we’ll reply on WhatsApp with themes and a clear quote.',
}) {
  return (
    <section className="cta-band-wrap">
      <Reveal className="container">
        <div className="cta-band glass">
          <div>
            <h2 dangerouslySetInnerHTML={{ __html: title }} />
            <p>{sub}</p>
          </div>
          <div className="cta-actions">
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn-gold">WhatsApp Us</a>
            <a href={`tel:${BUSINESS.phones[0]}`} className="btn btn-glass">Call {BUSINESS.phones[0]}</a>
            <Link to="/contact" className="link-arrow">Enquiry form <span>→</span></Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
