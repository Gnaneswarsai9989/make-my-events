import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import AboutIntro from '../components/AboutIntro'
import Services from '../components/Services'
import Showcase from '../components/Showcase'
import Process from '../components/Process'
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
      <div className="band"><Services images={images} limit={6} showAll /></div>
      <Showcase media={media} isStock={isStock} />
      <div className="band"><Process /></div>
      <WhyUs />
      <Testimonials />
      <CtaBand />
    </>
  )
}
