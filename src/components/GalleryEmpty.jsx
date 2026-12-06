import { Link } from 'react-router-dom'

/** Elegant placeholder tiles shown until photos are uploaded */
export default function GalleryEmpty({ notConfigured }) {
  return (
    <div className="gallery-empty">
      <div className="ghost-grid">
        {['🎁', '🪔', '🌸', '🥻', '💍', '💐'].map((e, i) => (
          <div key={i} className="ghost-tile" style={{ animationDelay: `${i * 0.2}s` }}><span>{e}</span></div>
        ))}
      </div>
      <p className="muted">
        {notConfigured
          ? 'Gallery will appear here once Cloudinary is connected (see README).'
          : 'Our latest work will appear here soon.'}{' '}
        <Link to="/admin" className="link-arrow">Upload photos →</Link>
      </p>
    </div>
  )
}
