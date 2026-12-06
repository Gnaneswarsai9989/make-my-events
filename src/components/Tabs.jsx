import { motion } from 'framer-motion'

/**
 * Glass segmented tabs with a sliding gold indicator.
 * tabs: [{ id, label, count? }]  ·  group: unique name so multiple tab bars animate independently
 */
export default function Tabs({ tabs, value, onChange, group, size = 'md', className = '' }) {
  return (
    <div className={`tabs tabs--${size} ${className}`} role="tablist">
      {tabs.map((t) => {
        const active = t.id === value
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            className={`tab ${active ? 'is-active' : ''}`}
            onClick={() => onChange(t.id)}
          >
            {active && (
              <motion.span layoutId={`tab-ind-${group}`} className="tab-ind" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
            )}
            <span className="tab-label">{t.label}</span>
            {t.count != null && <span className="tab-count">{t.count}</span>}
          </button>
        )
      })}
    </div>
  )
}
