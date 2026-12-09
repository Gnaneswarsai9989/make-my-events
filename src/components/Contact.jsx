import { useState } from 'react'
import { motion } from 'framer-motion'
import { BUSINESS, waLink } from '../config'
import { CATEGORIES } from '../data'
import SectionTitle from './SectionTitle'
import TiltCard from './TiltCard'

/** No backend: the enquiry opens WhatsApp with a pre-filled message */
export default function Contact({ showTitle = true }) {
  const [f, setF] = useState({ name: '', phone: '', event: CATEGORIES[0].label, date: '', msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const text = `Hi Make My Events! 🎉\nName: ${f.name}\nPhone: ${f.phone}\nEvent: ${f.event}\nDate: ${f.date || 'TBD'}\nDetails: ${f.msg || '-'}`
    window.open(waLink(text), '_blank')
  }
  return (
    <section className="section contact" id="contact">
      <div className="container">
        {showTitle && <SectionTitle kicker="Let's celebrate" title="Tell us about your <em>moment</em>" sub="Share a few details and we'll reply on WhatsApp with ideas and a quote." />}
        <div className="contact-grid">
          <motion.form className="contact-form glass" onSubmit={submit}
            initial={{ opacity: 0, rotateY: 20, x: -40 }} whileInView={{ opacity: 1, rotateY: 0, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.9 }} style={{ transformPerspective: 1200 }}>
            <div className="row">
              <label>Your name<input required value={f.name} onChange={set('name')} placeholder="Full name" /></label>
              <label>Phone<input required type="tel" value={f.phone} onChange={set('phone')} placeholder="10-digit mobile" /></label>
            </div>
            <div className="row">
              <label>Event type
                <select value={f.event} onChange={set('event')}>{CATEGORIES.map((c) => <option key={c.id}>{c.label}</option>)}</select>
              </label>
              <label>Event date<input type="date" value={f.date} onChange={set('date')} /></label>
            </div>
            <label>Tell us more<textarea rows="4" value={f.msg} onChange={set('msg')} placeholder="Venue, theme, guest count, budget…" /></label>
            <button className="btn btn-gold" type="submit">Send on WhatsApp →</button>
          </motion.form>
          <div className="contact-cards">
            {BUSINESS.phones.map((p, i) => (
              <TiltCard key={p} className={`contact-card glass ${i < 2 ? 'contact-card--main' : ''}`}>
                <span>📞</span><div><small>{i === 0 ? 'Main line · Call / WhatsApp' : i === 1 ? 'Main line · Call' : 'Alternate number'}</small><a href={`tel:${p}`}>{p}</a></div>
              </TiltCard>
            ))}
            <TiltCard className="contact-card glass">
              <span>📸</span><div><small>Instagram</small><a href={BUSINESS.instagram} target="_blank" rel="noreferrer">{BUSINESS.instagramHandle}</a></div>
            </TiltCard>
            <TiltCard className="contact-card glass">
              <span>📍</span><div><small>Based in</small><b>{BUSINESS.area}</b></div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  )
}
