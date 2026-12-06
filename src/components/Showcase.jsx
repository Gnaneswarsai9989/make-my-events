import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data'
import SectionTitle from './SectionTitle'
import Tabs from './Tabs'
import GalleryGrid from './GalleryGrid'
import Reveal from './Reveal'

/** Home-page showcase: Films / Photographs tabs + category tabs */
export default function Showcase({ media, isStock }) {
  const [picked, setKind] = useState('video')
  const [cat, setCat] = useState('all')

  const films = media.filter((m) => m.type === 'video').length
  const photos = media.length - films
  // fall back to whichever tab actually has content (e.g. only photos uploaded so far)
  const kind = picked === 'video' && !films && photos ? 'image' : picked === 'image' && !photos && films ? 'video' : picked
  const ofKind = useMemo(() => media.filter((m) => m.type === kind), [media, kind])
  const cats = [{ id: 'all', label: 'All' }, ...CATEGORIES.filter((c) => ofKind.some((m) => m.category === c.id))]
  const shown = cat === 'all' ? ofKind : ofKind.filter((m) => m.category === cat)

  const switchKind = (k) => { setKind(k); setCat('all') }

  return (
    <section className="section showcase" id="showcase">
      <div className="container">
        <SectionTitle
          kicker={isStock ? 'Showcase' : 'Recent work'}
          title="Moments, in <em>motion</em> & frame"
          sub={isStock ? 'A glimpse of the styles we create — décor films and photographs.' : 'Films and photographs straight from our recent events.'}
        />
        <Reveal className="showcase-tabs">
          <Tabs
            group="kind"
            size="lg"
            value={kind}
            onChange={switchKind}
            tabs={[
              { id: 'video', label: '▶ Films', count: films },
              { id: 'image', label: '◈ Photographs', count: photos },
            ]}
          />
          {cats.length > 2 && <Tabs group="show-cat" size="sm" value={cat} onChange={setCat} tabs={cats} className="tabs--scroll" />}
        </Reveal>
        {shown.length ? (
          <GalleryGrid key={kind} images={shown} limit={kind === 'video' ? 6 : 9} variant={kind === 'video' ? 'films' : 'masonry'} />
        ) : (
          <p className="center muted">Nothing here yet — check back soon.</p>
        )}
        <Reveal className="center mt"><Link to="/gallery" className="btn btn-glass">Explore full gallery →</Link></Reveal>
      </div>
    </section>
  )
}
