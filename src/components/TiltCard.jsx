import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/** 3D elevation card: tilts toward the pointer with a moving light sheen */
export default function TiltCard({ children, className = '', max = 14, style }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 200, damping: 18 })
  const glareX = useTransform(mx, [0, 1], ['0%', '100%'])
  const glareY = useTransform(my, [0, 1], ['0%', '100%'])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const reset = () => { mx.set(0.5); my.set(0.5) }

  return (
    <motion.div
      className={`tilt ${className}`}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', transformPerspective: 900, ...style }}
      whileHover={{ scale: 1.03, z: 40 }}
    >
      {children}
      <motion.span
        className="tilt-glare"
        style={{
          background: useTransform([glareX, glareY], ([x, y]) =>
            `radial-gradient(circle at ${x} ${y}, rgba(255,236,200,.22), transparent 55%)`),
        }}
      />
    </motion.div>
  )
}
