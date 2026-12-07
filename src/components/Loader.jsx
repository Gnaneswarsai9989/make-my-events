import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      className="loader"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src="/logo-full.webp"
        alt="Make My Events"
        className="loader-logo"
        initial={{ scale: 0.6, opacity: 0, rotateY: -90 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.p
        className="loader-text"
        initial={{ opacity: 0, letterSpacing: '0.1em' }}
        animate={{ opacity: 1, letterSpacing: '0.5em' }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        DESIGN · CELEBRATE · CHERISH
      </motion.p>
      <motion.span className="loader-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5 }} />
    </motion.div>
  )
}
