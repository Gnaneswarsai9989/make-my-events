import { Link } from 'react-router-dom'
import { BUSINESS, waLink } from '../config'
import { SERVICES } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand brand--footer" aria-label="Make My Events — Home">
            <img className="brand-logo brand-logo--footer" src="/logo-full.webp" alt="Make My Events" width="1000" height="371" loading="lazy" />
          </Link>
          <p className="muted">Weddings, receptions, sangeeth, haldi, saree functions, poojas, corporate events and more — crafted with love in {BUSINESS.city}.</p>
          <p className="script">{BUSINESS.tagline}</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>{SERVICES.slice(0, 9).map((s) => <li key={s.id}><Link to={`/services#${s.id}`}>{s.title}</Link></li>)}<li><Link to="/services">+ {SERVICES.length - 9} more →</Link></li></ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/services#themes">Saree themes</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact & FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h4>Reach us</h4>
          <ul>
            {BUSINESS.phones.map((p) => <li key={p}><a href={`tel:${p}`}>📞 {p}</a></li>)}
            <li><a href={waLink()} target="_blank" rel="noreferrer">💬 WhatsApp</a></li>
            <li><a href={BUSINESS.instagram} target="_blank" rel="noreferrer">📸 {BUSINESS.instagramHandle}</a></li>
            <li>📍 {BUSINESS.area}</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Make My Events, {BUSINESS.city}. All rights reserved.</span>
      </div>
    </footer>
  )
}
