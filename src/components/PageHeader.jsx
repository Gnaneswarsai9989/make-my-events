import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

/** Inner-page hero: background image, breadcrumb, kicker, title and intro */
export default function PageHeader({ kicker, title, sub, image, crumb }) {
  return (
    <header className="page-header">
      {image && <div className="ph-bg" style={{ backgroundImage: `url(${image})` }} />}
      <div className="ph-veil" />
      <div className="container ph-inner">
        <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Link to="/">Home</Link><span>/</span><b>{crumb}</b>
        </motion.nav>
        {kicker && (
          <motion.span className="kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>{kicker}</motion.span>
        )}
        <motion.h1 className="page-h1" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          dangerouslySetInnerHTML={{ __html: title }} />
        {sub && (
          <motion.p className="ph-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>{sub}</motion.p>
        )}
      </div>
    </header>
  )
}
