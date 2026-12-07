import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from './SectionTitle'
import Tabs from './Tabs'
import MediaViews from './MediaViews'
import Reveal from './Reveal'

const MAX = 30 // newest items shown on the home page (all are on /gallery)

/** Home-page showcase: premium display styles + Photos/Films filter */
export default function Showcase({ media, isStock }) {
  const [view, setView] = useState('curve')
  const [kind, setKind] = useState('all')

  const films = media.filter((m) => m.type === 'video').length
  const photos = media.length - films
  const shown = useMemo(() => (kind === 'all' ? media : media.filter((m) => m.type === kind)).slice(0, MAX), [media, kind])

  const kinds = [
    { id: 'all', label: 'All', count: media.length },
    ...(photos ? [{ id: 'image', label: 'Photographs', count: photos }] : []),
    ...(films ? [{ id: 'video', label: 'Films', count: films }] : []),
  ]

  return (
    <section className="section showcase" id="showcase">
      <div className="container">
        <SectionTitle
          kicker={isStock ? 'Showcase' : 'Recent work'}
          title="Moments, in <em>motion</em> & frame"
          sub={isStock ? 'A glimpse of the styles we create — décor films and photographs.' : 'Films and photographs straight from our recent events.'}
        />
      </div>
      <Reveal className="container showcase-controls">
        {kinds.length > 2 && <Tabs group="show-kind" size="sm" value={kind} onChange={setKind} tabs={kinds} />}
      </Reveal>
      <div className={view === 'curve' || view === 'reel' ? 'showcase-bleed' : 'container'}>
        {shown.length
          ? <MediaViews items={shown} view={view} onViewChange={setView} group="home" gridLimit={9} />
          : <p className="center muted">Nothing here yet — check back soon.</p>}
      </div>
      <Reveal className="center mt"><Link to="/gallery" className="btn btn-glass">Explore full gallery →</Link></Reveal>
    </section>
  )
}
