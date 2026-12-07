import { env, send, readBody, passwordOk } from './_lib.js'

/**
 * POST { publicId, type: 'image' | 'video' } with header "x-admin-password".
 * Permanently deletes one gallery item from Cloudinary using the Admin API (server-side secret).
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' })
  const { cloud, key, secret } = env()
  if (!cloud || !key || !secret) {
    return send(res, 500, { error: 'Delete is not configured on the server: set CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.' })
  }
  if (!passwordOk(req.headers['x-admin-password'])) return send(res, 401, { error: 'Not authorised — please log in again.' })

  let body
  try { body = await readBody(req) } catch { return send(res, 400, { error: 'Invalid request' }) }
  const { publicId, type } = body
  // only allow deleting items inside the website's own folder
  if (typeof publicId !== 'string' || !/^makemyevents\/[\w\-/]+$/.test(publicId) || !['image', 'video'].includes(type)) {
    return send(res, 400, { error: 'Invalid item' })
  }

  const url = `https://api.cloudinary.com/v1_1/${cloud}/resources/${type}/upload?public_ids[]=${encodeURIComponent(publicId)}&invalidate=true`
  try {
    const r = await fetch(url, {
      method: 'DELETE',
      headers: { Authorization: 'Basic ' + Buffer.from(`${key}:${secret}`).toString('base64') },
    })
    const data = await r.json().catch(() => ({}))
    if (!r.ok) return send(res, r.status, { error: data?.error?.message || `Cloudinary error (${r.status})` })
    const result = data.deleted?.[publicId]
    if (result !== 'deleted' && result !== 'not_found') return send(res, 502, { error: `Delete failed (${result || 'unknown'})` })
    return send(res, 200, { ok: true, result })
  } catch (e) {
    return send(res, 502, { error: 'Could not reach Cloudinary' })
  }
}
