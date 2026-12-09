import { motion } from 'framer-motion'
import { BUSINESS, waLink } from '../config'
import WaIcon from './WaIcon'

/** Two compact glass WhatsApp icon buttons (one per number; numbers stay hidden), stacked bottom-right */
export default function WhatsAppFab() {
  return (
    <div className="wa-stack">
      {BUSINESS.whatsapps.map((n, i) => (
        <motion.a key={n} href={waLink(undefined, n)} target="_blank" rel="noreferrer" className="wa-fab"
          aria-label={`Chat on WhatsApp ${n}`}
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.1 + i * 0.15, type: 'spring', stiffness: 160, damping: 18 }}
          whileHover={{ x: -4 }} whileTap={{ scale: 0.96 }}>
          <span className="wa-ico"><WaIcon size={21} />{i === 0 && <i className="wa-dot" aria-hidden />}</span>
        </motion.a>
      ))}
    </div>
  )
}
