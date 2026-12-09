import PageHeader from '../components/PageHeader'
import Contact from '../components/Contact'
import Faq from '../components/Faq'
import { SERVICES } from '../data'

export default function ContactPage() {
  return (
    <>
      <PageHeader crumb="Contact" kicker="Let’s celebrate" title="Plan your event <em>with us</em>"
        sub="Call, WhatsApp or send the form — we usually reply with ideas and a quote."
        image={SERVICES[10].image(1800)} />
      <Contact showTitle={false} />
      <Faq />
    </>
  )
}
