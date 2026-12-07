import { useState } from 'react'
import Tabs from './Tabs'
import GalleryGrid from './GalleryGrid'
import Lightbox from './Lightbox'
import CurvedStrip from './media/CurvedStrip'
import Reel from './media/Reel'
import Spotlight from './media/Spotlight'

export const VIEWS = [
  { id: 'curve', label: '◠ Curved' },
  { id: 'reel', label: '≋ Reel' },
  { id: 'spot', label: '◉ Spotlight' },
  { id: 'grid', label: '▦ Grid' },
]

/** One media list, four premium display styles */
export default function MediaViews({ items, view, onViewChange, group = 'mv', gridLimit }) {
  const [open, setOpen] = useState(-1)
  return (
    <>
      <div className="view-switch">
        <Tabs group={`${group}-view`} size="lg" value={view} onChange={onViewChange} tabs={VIEWS} className="tabs--scroll" />
      </div>
      <div className={`media-view media-view--${view}`}>
        {view === 'grid' && <GalleryGrid images={items} limit={gridLimit} />}
        {view === 'curve' && <CurvedStrip items={items} onOpen={setOpen} />}
        {view === 'reel' && <Reel items={items} onOpen={setOpen} />}
        {view === 'spot' && <Spotlight items={items} onOpen={setOpen} />}
      </div>
      {view !== 'grid' && <Lightbox images={items} index={open} setIndex={setOpen} />}
    </>
  )
}
