import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import WhatsAppFab from './components/WhatsAppFab'
import CursorGlow from './components/CursorGlow'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import About from './pages/About'
import ServicesPage from './pages/ServicesPage'
import Surprises from './pages/Surprises'
import Themes from './pages/Themes'
import ContactPage from './pages/ContactPage'
import Admin from './pages/Admin'

const Page = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -24 }}
    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.main>
)

export default function App() {
  const location = useLocation()
  const [booting, setBooting] = useState(true)
  const isAdmin = location.pathname.startsWith('/admin')

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 1700)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0 })
  }, [location.pathname, location.hash])

  return (
    <>
      <AnimatePresence>{booting && <Loader key="loader" />}</AnimatePresence>
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/services" element={<Page><ServicesPage /></Page>} />
          <Route path="/surprises" element={<Page><Surprises /></Page>} />
          <Route path="/themes" element={<Page><Themes /></Page>} />
          <Route path="/gallery" element={<Page><Gallery /></Page>} />
          <Route path="/contact" element={<Page><ContactPage /></Page>} />
          <Route path="/admin" element={<Page><Admin /></Page>} />
          <Route path="*" element={<Page><Home /></Page>} />
        </Routes>
      </AnimatePresence>
      {!isAdmin && <WhatsAppFab />}
      <Footer />
    </>
  )
}
