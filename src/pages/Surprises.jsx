import PageHeader from '../components/PageHeader'
import SurpriseSpotlight from '../components/SurpriseSpotlight'
import Process from '../components/Process'
import CtaBand from '../components/CtaBand'
import { SURPRISE_STEPS } from '../data'
import { SERVICE_COVERS } from '../media'

export default function Surprises() {
  return (
    <>
      <PageHeader crumb="Surprise Events" kicker="Newly launched" title="Surprises they’ll <em>never</em> forget"
        sub="Birthdays, anniversaries, proposals and welcome-homes — planned secretly, revealed beautifully."
        image={SERVICE_COVERS.surprise(1800)} />
      <SurpriseSpotlight />
      <Process items={SURPRISE_STEPS} kicker="How a surprise works" title="Planned in <em>secret</em>" />
      <CtaBand title="Got someone to <em>surprise</em>?" sub="Tell us who, when and where — we’ll handle the rest quietly." />
    </>
  )
}
