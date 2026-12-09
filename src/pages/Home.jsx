import Hero from '../components/Hero'
import StoryIntro from '../components/StoryIntro'
import ServiceNames from '../components/ServiceNames'
import Band from '../components/Band'
import StackCards from '../components/StackCards'
import Showcase from '../components/Showcase'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import CtaBand from '../components/CtaBand'
import Films from '../components/Films'
import useGallery from '../hooks/useGallery'

export default function Home() {
  const { media, images, covers } = useGallery()
  const photos = media.filter((m) => m.type === 'image')
  return (
    <div className="home">
      <Hero />
      <StoryIntro />
      <ServiceNames covers={covers} media={media} />
      <Band />
      <StackCards covers={covers} />
      <Showcase media={photos} />
      <Films images={images} />
      <Process kicker="The Journey" title="From vision to <em>unforgettable reality</em>" />
      <Testimonials />
      <CtaBand />
    </div>
  )
}
