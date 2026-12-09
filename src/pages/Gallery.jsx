import useGallery from '../hooks/useGallery'
import GalleryGrid from '../components/GalleryGrid'
import PageHeader from '../components/PageHeader'
import { SERVICES } from '../data'

export default function Gallery() {
  const { media, isStock, loading } = useGallery()
  return (
    <>
      <PageHeader crumb="Gallery" kicker="Portfolio" title="Our <em>Gallery</em>" image={SERVICES[1].image(1800)}
        sub={isStock ? 'A glimpse of the celebrations and décor styles we create.' : 'Photos and films straight from our recent events.'} />
      <section className="section section--tight">
        <div className="container">
          {loading ? <div className="spinner" /> : <GalleryGrid images={media} />}
        </div>
      </section>
    </>
  )
}
