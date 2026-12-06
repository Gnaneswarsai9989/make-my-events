import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ADMIN_PASSWORD, CLOUDINARY, isCloudinaryReady } from '../config'
import { CATEGORIES } from '../data'
import { uploadMedia } from '../lib/cloudinary'
import useGallery from '../hooks/useGallery'

const SESSION_KEY = 'mme_admin_ok'
const getOk = () => { try { return sessionStorage.getItem(SESSION_KEY) === '1' } catch { return false } }

function Login({ onOk }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    if (ADMIN_PASSWORD && pw === ADMIN_PASSWORD) {
      try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* ignore */ }
      onOk()
    } else { setErr(true); setTimeout(() => setErr(false), 600) }
  }
  return (
    <section className="section page-top admin-login">
      <motion.form className="glass login-card" onSubmit={submit}
        animate={err ? { x: [0, -14, 14, -10, 10, 0] } : { x: 0 }} transition={{ duration: 0.5 }}>
        <img src="/logo.jpg" alt="" className="login-logo" />
        <h2>Admin <em>Access</em></h2>
        <p className="muted">Enter the password to upload photos & videos to the gallery.</p>
        <input type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
        {err && <p className="error">Incorrect password</p>}
        {!ADMIN_PASSWORD && <p className="error">Set VITE_ADMIN_PASSWORD in your .env file.</p>}
        <button className="btn btn-gold" type="submit">Unlock</button>
      </motion.form>
    </section>
  )
}

export default function Admin() {
  const [ok, setOk] = useState(getOk)
  const [category, setCategory] = useState(CATEGORIES[0].id)
  const [caption, setCaption] = useState('')
  const [queue, setQueue] = useState([]) // {id, file, preview, progress, status, error}
  const [drag, setDrag] = useState(false)
  const { images, reload } = useGallery()

  const addFiles = useCallback((files) => {
    const items = [...files].filter((f) => f.type.startsWith('image/') || f.type.startsWith('video/')).map((file) => ({
      id: `${file.name}-${file.size}-${Math.random()}`, file, isVideo: file.type.startsWith('video/'), preview: URL.createObjectURL(file), progress: 0, status: 'ready',
    }))
    setQueue((q) => [...q, ...items])
  }, [])

  const update = (id, patch) => setQueue((q) => q.map((it) => (it.id === id ? { ...it, ...patch } : it)))

  const uploadAll = async () => {
    const pending = queue.filter((q) => q.status === 'ready' || q.status === 'error')
    for (const it of pending) {
      update(it.id, { status: 'uploading', error: '' })
      try {
        await uploadMedia(it.file, { category, caption }, (p) => update(it.id, { progress: p }))
        update(it.id, { status: 'done', progress: 100 })
      } catch (e) {
        update(it.id, { status: 'error', error: e.message })
      }
    }
    setTimeout(reload, 1500)
  }

  if (!ok) return <Login onOk={() => setOk(true)} />

  const busy = queue.some((q) => q.status === 'uploading')
  const readyCount = queue.filter((q) => q.status === 'ready' || q.status === 'error').length

  return (
    <section className="section page-top admin">
      <div className="container">
        <div className="admin-head">
          <div>
            <span className="kicker">Dashboard</span>
            <h1 className="page-h1">Upload <em>Media</em></h1>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => { sessionStorage.removeItem(SESSION_KEY); setOk(false) }}>Log out</button>
        </div>

        {!isCloudinaryReady() && (
          <div className="notice">⚠️ Cloudinary is not configured. Add <code>VITE_CLOUDINARY_CLOUD_NAME</code> and <code>VITE_CLOUDINARY_UPLOAD_PRESET</code> to <code>.env</code> and restart.</div>
        )}

        <div className="admin-grid">
          <div className="glass admin-panel">
            <label>Category
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </label>
            <label>Caption (optional)
              <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="e.g. Royal Palace theme – Brodipet" />
            </label>
            <div
              className={`dropzone ${drag ? 'is-drag' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files) }}
            >
              <input type="file" accept="image/*,video/*" multiple onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} />
              <span className="dz-icon">⬆</span>
              <b>Drop photos or videos here</b>
              <small>or tap to choose · multiple allowed · videos up to 100 MB</small>
            </div>
            <button className="btn btn-gold" disabled={!readyCount || busy || !isCloudinaryReady()} onClick={uploadAll}>
              {busy ? 'Uploading…' : `Upload ${readyCount || ''} to Cloudinary`}
            </button>
            {queue.some((q) => q.status === 'done') && (
              <button className="btn btn-ghost btn-sm" onClick={() => setQueue((q) => q.filter((x) => x.status !== 'done'))}>Clear finished</button>
            )}
            <p className="muted tiny">Uploads go to folder <code>{CLOUDINARY.folder}/{category}</code>. To delete a photo or video, remove it in your Cloudinary Media Library.</p>
          </div>

          <div className="queue">
            <AnimatePresence>
              {queue.map((it) => (
                <motion.div key={it.id} className={`queue-item ${it.status}`} layout
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                  {it.isVideo ? <video src={it.preview} muted playsInline /> : <img src={it.preview} alt="" />}
                  {it.isVideo && <span className="q-kind">▶</span>}
                  <div className="q-bar"><span style={{ width: `${it.progress}%` }} /></div>
                  <span className="q-status">{it.status === 'done' ? '✓' : it.status === 'error' ? '!' : it.status === 'uploading' ? `${it.progress}%` : ''}</span>
                  {it.status === 'ready' && <button className="q-remove" onClick={() => setQueue((q) => q.filter((x) => x.id !== it.id))}>✕</button>}
                  {it.error && <small className="q-err">{it.error}</small>}
                </motion.div>
              ))}
            </AnimatePresence>
            {!queue.length && <p className="muted center">Selected photos & videos will appear here.</p>}
          </div>
        </div>

        <h3 className="admin-sub">Live gallery ({images.length}) <button className="link-arrow" onClick={reload}>↻ refresh</button></h3>
        <div className="admin-thumbs">
          {images.map((img) => (
            <figure key={img.key}>
              <img src={img.thumb(300)} alt="" loading="lazy" />
              <figcaption>{img.type === 'video' ? '▶ ' : ''}{CATEGORIES.find((c) => c.id === img.category)?.label || img.category}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
