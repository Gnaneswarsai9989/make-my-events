import PageHeader from '../components/PageHeader'
import ServiceGrid from '../components/ServiceGrid'
import SareeThemes from '../components/SareeThemes'
import Process from '../components/Process'
import Faq from '../components/Faq'
import CtaBand from '../components/CtaBand'
import useGallery from '../hooks/useGallery'
import { SERVICES } from '../data'

export default function ServicesPage() {
  const { covers } = useGallery()
  return (
    <>
      <PageHeader crumb="Services" kicker="What we do" title="Every celebration, <em>beautifully</em> styled"
        sub={`${SERVICES.length} services — décor, entries, catering and photography — delivered by one team.`}
        image={SERVICES[0].image(1800)} />
      <ServiceGrid covers={covers} />
      <SareeThemes />
      <Process />
      <Faq />
      <CtaBand />
    </>
  )
}
