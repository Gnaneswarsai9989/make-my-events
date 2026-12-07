// Shared helpers for the serverless API (files starting with "_" are not exposed as routes on Vercel).
// Runs ONLY on the server — secrets here never reach the browser.
import { timingSafeEqual } from 'node:crypto'

export const env = () => ({
  cloud: process.env.CLOUDINARY_CLOUD_NAME || process.env.VITE_CLOUDINARY_CLOUD_NAME || '',
  key: process.env.CLOUDINARY_API_KEY || '',
  secret: process.env.CLOUDINARY_API_SECRET || '',
  adminPassword: process.env.ADMIN_PASSWORD || '',
})

export function send(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

export function readBody(req) {
  if (req.body !== undefined) return Promise.resolve(typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body)
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (c) => { data += c; if (data.length > 10_000) reject(new Error('Body too large')) })
    req.on('end', () => { try { resolve(data ? JSON.parse(data) : {}) } catch (e) { reject(e) } })
    req.on('error', reject)
  })
}

/** Constant-time password comparison */
export function passwordOk(given) {
  const expected = env().adminPassword
  if (!expected || typeof given !== 'string') return false
  const a = Buffer.from(given), b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}
