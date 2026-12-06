import PageHeader from '../components/PageHeader'
import Values from '../components/Values'
import Stats from '../components/Stats'
import WhyUs from '../components/WhyUs'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import CtaBand from '../components/CtaBand'
import { SERVICE_COVERS } from '../media'

export default function About() {
  return (
    <>
      <PageHeader crumb="About" kicker="About us" title="The studio behind your <em>celebrations</em>"
        sub="A Guntur event design team for weddings, surprises, poojas, saree functions and more."
        image={SERVICE_COVERS.wedding(1800)} />
      <Values />
      <Stats />
      <WhyUs />
      <Process />
      <Testimonials />
      <CtaBand />
    </>
  )
}
