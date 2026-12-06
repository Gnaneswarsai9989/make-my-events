import PageHeader from '../components/PageHeader'
import SareeThemes from '../components/SareeThemes'
import WhyUs from '../components/WhyUs'
import CtaBand from '../components/CtaBand'
import { THEME_INCLUDES } from '../data'
import { SERVICE_COVERS } from '../media'

export default function Themes() {
  return (
    <>
      <PageHeader crumb="Saree Themes" kicker="Saree & half-saree functions" title="Theme-based <em>alankaram</em>"
        sub="Eight signature moods, each adapted to your venue, colours and family traditions."
        image={SERVICE_COVERS.saree(1800)} />
      <SareeThemes showTitle={false} />
      <WhyUs items={THEME_INCLUDES} kicker="What’s included" title="Every detail, <em>themed</em>"
        sub="A complete function set-up — pick what you need, we style it all to match." />
      <CtaBand title="Found your <em>theme</em>?" sub="Send us the theme name and your date — we’ll share a mood board and quote." />
    </>
  )
}
