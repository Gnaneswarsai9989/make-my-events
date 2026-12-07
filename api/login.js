import { env, send, readBody, passwordOk } from './_lib.js'

/** POST { password } → 200 if it matches the server-only ADMIN_PASSWORD */
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' })
  if (!env().adminPassword) return send(res, 500, { error: 'ADMIN_PASSWORD is not set on the server.' })
  let body
  try { body = await readBody(req) } catch { return send(res, 400, { error: 'Invalid request' }) }
  if (!passwordOk(body.password)) {
    await new Promise((r) => setTimeout(r, 600)) // slow down guessing
    return send(res, 401, { error: 'Incorrect password' })
  }
  return send(res, 200, { ok: true })
}
