import { useCallback, useEffect, useState } from 'react'
import { fetchGallery } from '../lib/cloudinary'
import { isCloudinaryReady } from '../config'
import { STOCK_MEDIA } from '../media'

/**
 * images  – your own Cloudinary uploads (photos + videos)
 * media   – uploads if any exist, otherwise the default stock visuals
 * isStock – true while the default visuals are being shown
 */
export default function useGallery() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    if (!isCloudinaryReady()) {
      setLoading(false)
      setError('not-configured')
      return
    }
    setLoading(true)
    try {
      setImages(await fetchGallery())
      setError('')
    } catch (e) {
      setError(e.message)
      setImages([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])
  const isStock = !images.length
  return { images, media: isStock ? STOCK_MEDIA : images, isStock, loading, error, reload: load }
}
