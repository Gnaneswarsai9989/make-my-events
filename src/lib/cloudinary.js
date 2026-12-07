import { CLOUDINARY } from '../config'

const base = () => `https://res.cloudinary.com/${CLOUDINARY.cloudName}`

/** Optimised delivery URL for an uploaded image (raw Cloudinary resource) */
export function imgUrl(r, width = 900) {
  return `${base()}/image/upload/f_auto,q_auto,c_limit,w_${width}/v${r.version}/${r.public_id}.${r.format}`
}
const videoUrl = (r, width = 1280) => `${base()}/video/upload/q_auto,vc_auto,c_limit,w_${width}/v${r.version}/${r.public_id}.mp4`
const videoPoster = (r, width = 900) => `${base()}/video/upload/so_1,f_jpg,q_auto,c_limit,w_${width}/v${r.version}/${r.public_id}.jpg`

/** Normalise a Cloudinary resource into the shared media shape used across the site */
function toMedia(r, type) {
  const media = {
    key: `${type}-${r.public_id}`,
    publicId: r.public_id,
    type,
    caption: r.context?.custom?.caption || '',
    category: r.context?.custom?.category || 'other',
    width: r.width,
    height: r.height,
    created_at: r.created_at || '',
  }
  if (type === 'video') {
    return { ...media, src: videoUrl(r), thumb: (w = 900) => videoPoster(r, w), poster: videoPoster(r, 1280) }
  }
  return { ...media, thumb: (w = 900) => imgUrl(r, w), full: imgUrl(r, 1800) }
}

async function list(type) {
  const res = await fetch(`${base()}/${type}/list/${CLOUDINARY.galleryTag}.json?t=${Date.now()}`)
  if (res.status === 404) return [] // nothing uploaded with the tag yet
  if (!res.ok) throw new Error(`Cloudinary ${type} list failed (${res.status})`)
  const data = await res.json()
  return (data.resources || []).map((r) => toMedia(r, type))
}

/**
 * Fetch all gallery photos AND videos via Cloudinary's client-side "resource list" (by tag).
 * Requires: Settings → Security → uncheck "Resource list" under Restricted media types.
 */
export async function fetchGallery() {
  const [images, videos] = await Promise.allSettled([list('image'), list('video')])
  if (images.status === 'rejected' && videos.status === 'rejected') throw images.reason
  const all = [
    ...(images.status === 'fulfilled' ? images.value : []),
    ...(videos.status === 'fulfilled' ? videos.value : []),
  ]
  return all.sort((a, b) => b.created_at.localeCompare(a.created_at))
}

/** Unsigned upload (image or video) with progress. Resolves with the Cloudinary response. */
export function uploadMedia(file, { category, caption }, onProgress) {
  return new Promise((resolve, reject) => {
    const fd = new FormData()
    fd.append('file', file)
    fd.append('upload_preset', CLOUDINARY.uploadPreset)
    fd.append('folder', `${CLOUDINARY.folder}/${category}`)
    fd.append('tags', `${CLOUDINARY.galleryTag},mme_${category}`)
    const clean = (s) => String(s).replace(/[|=]/g, ' ')
    fd.append('context', `category=${clean(category)}|caption=${clean(caption || '')}`)

    const kind = file.type.startsWith('video/') ? 'video' : 'image'
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUDINARY.cloudName}/${kind}/upload`)
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(Math.round((e.loaded / e.total) * 100))
    xhr.onload = () => {
      let body = {}
      try { body = JSON.parse(xhr.responseText) } catch { /* ignore */ }
      if (xhr.status >= 200 && xhr.status < 300) resolve(body)
      else reject(new Error(body?.error?.message || `Upload failed (${xhr.status})`))
    }
    xhr.onerror = () => reject(new Error('Network error during upload'))
    xhr.send(fd)
  })
}

/* ── Admin API (server-side functions in /api) ── */
async function api(path, { body, password } = {}) {
  let res
  try {
    res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(password ? { 'x-admin-password': password } : {}) },
      body: JSON.stringify(body || {}),
    })
  } catch {
    throw new Error('Server not reachable')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw Object.assign(new Error(data.error || `Request failed (${res.status})`), { status: res.status })
  return data
}

/** Verifies the admin password on the server (it is never stored in the website code) */
export const adminLogin = (password) => api('/api/login', { body: { password } })

/** Permanently deletes one uploaded photo/video */
export const deleteMedia = (item, password) =>
  api('/api/delete', { body: { publicId: item.publicId, type: item.type }, password })
