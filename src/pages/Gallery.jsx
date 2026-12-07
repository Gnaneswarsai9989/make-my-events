import { useState } from 'react'
import useGallery from '../hooks/useGallery'
import MediaViews from '../components/MediaViews'
import Tabs from '../components/Tabs'
import { CATEGORIES } from '../data'
import PageHeader from '../components/PageHeader'
import { SERVICE_COVERS } from '../media'

export default function Gallery() {
  const { media, isStock, loading, error } = useGallery()
  const [kind, setKind] = useState('all')
  const [cat, setCat] = useState('all')
  const [view, setView] = useState('grid')

  const ofKind = kind === 'all' ? media : media.filter((m) => m.type === kind)
  const filtered = cat === 'all' ? ofKind : ofKind.filter((m) => m.category === cat)
  const count = (k) => (k === 'all' ? media.length : media.filter((m) => m.type === k).length)
  const cats = [{ id: 'all', label: 'All' }, ...CATEGORIES.filter((c) => ofKind.some((m) => m.category === c.id))]

  return (
    <>
    <PageHeader crumb="Gallery" kicker="Portfolio" title="Our <em>Gallery</em>" image={SERVICE_COVERS.wedding(1800)}
      sub={isStock
        ? 'A glimpse of the weddings, surprises, pooja décor and saree-function themes we create.'
        : 'Weddings, surprises, pooja décor, plates and saree-function themes — straight from our events.'} />
    <section className="section section--tight">
      <div className="container">

        <div className="gallery-tabs">
          <Tabs
            group="g-kind"
            size="lg"
            value={kind}
            onChange={(k) => { setKind(k); setCat('all') }}
            tabs={[
              { id: 'all', label: 'Everything', count: count('all') },
              { id: 'image', label: 'Photographs', count: count('image') },
              { id: 'video', label: 'Films', count: count('video') },
            ]}
          />
          <Tabs group="g-cat" size="sm" value={cat} onChange={setCat} tabs={cats} className="tabs--scroll" />
        </div>

        {loading ? <div className="spinner" />
          : filtered.length ? <MediaViews items={filtered} view={view} onViewChange={setView} group="gal" />
          : <p className="center muted">Nothing in this category yet.</p>}
        {error && error !== 'not-configured' && !loading && isStock && (
          <p className="center muted tiny">Live gallery unavailable right now — showing featured visuals.</p>
        )}
      </div>
    </section>
    </>
  )
}
