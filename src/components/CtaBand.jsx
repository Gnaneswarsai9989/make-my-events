import { Link } from 'react-router-dom'
import CallButtons from './CallButtons'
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
            <CallButtons />
            <Link to="/contact" className="link-arrow">Enquiry form <span>→</span></Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
