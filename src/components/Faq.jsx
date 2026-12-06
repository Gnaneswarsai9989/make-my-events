import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FAQS } from '../data'
import SectionTitle from './SectionTitle'

export default function Faq({ items = FAQS }) {
  const [open, setOpen] = useState(0)
  return (
    <section className="section faq-section">
      <div className="container faq-wrap">
        <SectionTitle kicker="FAQ" title="Questions, <em>answered</em>" sub="Quick answers to what families ask us most. Anything else — just message us on WhatsApp." center={false} />
        <div className="faq-list">
          {items.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`faq-item glass ${isOpen ? 'is-open' : ''}`}>
                <button className="faq-q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span>{f.q}</span>
                  <i aria-hidden>{isOpen ? '−' : '+'}</i>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
