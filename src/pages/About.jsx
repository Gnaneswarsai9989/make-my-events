import PageHeader from '../components/PageHeader'
import Values from '../components/Values'
import WhyUs from '../components/WhyUs'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import CtaBand from '../components/CtaBand'
import { SERVICES } from '../data'

export default function About() {
  return (
    <>
      <PageHeader crumb="About" kicker="About us" title="The studio behind your <em>celebrations</em>"
        sub="A Guntur event design team for weddings, receptions, ceremonies and every occasion in between."
        image={SERVICES[2].image(1800)} />
      <Values />
      <WhyUs />
      <Process />
      <Testimonials />
      <CtaBand />
    </>
  )
}
