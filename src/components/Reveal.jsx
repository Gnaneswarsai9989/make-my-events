import { motion } from 'framer-motion'

/** Fades + lifts children into view, with optional 3D tilt-in */
export default function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', tilt = false }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, rotateX: tilt ? 18 : 0 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
    >
      {children}
    </M>
  )
}
