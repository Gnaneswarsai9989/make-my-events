import PageHeader from '../components/PageHeader'
import Services from '../components/Services'
import Process from '../components/Process'
import Faq from '../components/Faq'
import CtaBand from '../components/CtaBand'
import useGallery from '../hooks/useGallery'
import { SERVICE_COVERS } from '../media'

export default function ServicesPage() {
  const { images } = useGallery()
  return (
    <>
      <PageHeader crumb="Services" kicker="What we do" title="Event services, <em>beautifully</em> styled"
        sub="Seven specialities — each designed, decorated and delivered by one team."
        image={SERVICE_COVERS.saree(1800)} />
      <Services images={images} showTitle={false} />
      <Process />
      <Faq />
      <CtaBand />
    </>
  )
}
