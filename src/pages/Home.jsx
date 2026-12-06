import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import AboutIntro from '../components/AboutIntro'
import Services from '../components/Services'
import Showcase from '../components/Showcase'
import Stats from '../components/Stats'
import WhyUs from '../components/WhyUs'
import Testimonials from '../components/Testimonials'
import CtaBand from '../components/CtaBand'
import useGallery from '../hooks/useGallery'

export default function Home() {
  const { images, media, isStock } = useGallery()
  return (
    <>
      <Hero />
      <Marquee />
      <AboutIntro />
      <Services images={images} limit={6} showAll />
      <Showcase media={media} isStock={isStock} />
      <Stats />
      <WhyUs />
      <Testimonials />
      <CtaBand />
    </>
  )
}
