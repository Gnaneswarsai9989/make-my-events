import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SAREE_THEMES } from '../data'
import { waLink } from '../config'
import SectionTitle from './SectionTitle'

export default function SareeThemes({ showTitle = true }) {
  const [active, setActive] = useState(0)
  const t = SAREE_THEMES[active]
  const [c1, c2, c3] = t.colors
  return (
    <section className="section themes" id="themes">
      <div className="container">
        {showTitle && <SectionTitle kicker="Saree & half-saree functions" title="Theme-based <em>alankaram</em> for every style" sub="Pick a mood — we build the backdrop, swing, entrance, stage and photo corners around it." />}
        <div className="themes-wrap">
          <div className="themes-list glass" role="tablist">
            {SAREE_THEMES.map((th, i) => (
              <button key={th.name} role="tab" aria-selected={i === active} className={i === active ? 'active' : ''}
                onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
                {i === active && <motion.span layoutId="theme-ind" className="theme-ind" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <span className="theme-name">{th.name}</span>
                <span className="dots">{th.colors.map((c) => <i key={c} style={{ background: c }} />)}</span>
              </button>
            ))}
          </div>
          <div className="theme-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.name}
                className="theme-preview"
                initial={{ opacity: 0, rotateY: 40, scale: 0.92 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -40, scale: 0.92 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ background: `linear-gradient(150deg, ${c1}, ${c2} 60%, ${c3})` }}
              >
                <div className="arch" style={{ borderColor: c3 }} />
                <div className="arch arch--inner" style={{ borderColor: c2 }} />
                <div className="garland">{Array.from({ length: 13 }).map((_, i) => <span key={i} style={{ background: i % 2 ? c3 : c2, animationDelay: `${i * 0.08}s` }} />)}</div>
                <div className="theme-caption">
                  <small>Theme {String(active + 1).padStart(2, '0')} / {String(SAREE_THEMES.length).padStart(2, '0')}</small>
                  <h3>{t.name}</h3>
                  <p>{t.mood}</p>
                  <a href={waLink(`Hi! I like the ${t.name} theme for a saree function.`)} target="_blank" rel="noreferrer" className="btn btn-gold btn-sm">Book this theme</a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
