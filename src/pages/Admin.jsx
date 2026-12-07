import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CLOUDINARY, isCloudinaryReady } from '../config'
import { CATEGORIES } from '../data'
import { uploadMedia, adminLogin, deleteMedia } from '../lib/cloudinary'
import useGallery from '../hooks/useGallery'

const SESSION_KEY = 'mme_admin_pw' // kept only for this browser tab session
const getPw = () => { try { return sessionStorage.getItem(SESSION_KEY) || '' } catch { return '' } }
const setPwStore = (v) => { try { v ? sessionStorage.setItem(SESSION_KEY, v) : sessionStorage.removeItem(SESSION_KEY) } catch { /* ignore */ } }

function Login({ onOk }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [checking, setChecking] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (!pw || checking) return
    setChecking(true); setErr('')
    try {
      await adminLogin(pw)
      setPwStore(pw)
      onOk(pw)
    } catch (ex) {
      setErr(ex.status === 401 ? 'Incorrect password' : ex.message)
    } finally {
      setChecking(false)
    }
  }
  return (
    <section className="section page-top admin-login">
      <motion.form className="glass login-card" onSubmit={submit}
        animate={err ? { x: [0, -14, 14, -10, 10, 0] } : { x: 0 }} transition={{ duration: 0.5 }} key={err}>
        <img src="/logo-full-sm.webp" alt="Make My Events" className="login-logo" />
        <h2>Admin <em>Access</em></h2>
        <p className="muted">Enter the password to upload photos & videos to the gallery.</p>
        <input type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
        {err && <p className="error">{err}</p>}
        <button className="btn btn-gold" type="submit" disabled={checking}>{checking ? 'Checking…' : 'Unlock'}</button>
      </motion.form>
    </section>
  )
}

export default function Admin() {
  const [password, setPassword] = useState(getPw)
  const [removed, setRemoved] = useState(() => new Set()) // keys deleted this session (Cloudinary list can lag ~1 min)
  const [deleting, setDeleting] = useState('')
  const [delError, setDelError] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0].id)
  const [caption, setCaption] = useState('')
  const [queue, setQueue] = useState([]) // {id, file, preview, progress, status, error}
  const [drag, setDrag] = useState(false)
  const { images: allImages, reload } = useGallery()
  const images = allImages.filter((i) => !removed.has(i.key))

  const remove = async (item) => {
    const what = item.type === 'video' ? 'video' : 'photo'
    if (!window.confirm(`Delete this ${what} permanently?\n\n${item.caption || ''}\n\nThis cannot be undone.`)) return
    setDeleting(item.key); setDelError('')
    try {
      await deleteMedia(item, password)
      setRemoved((s) => new Set(s).add(item.key))
    } catch (e) {
      if (e.status === 401) { setPwStore(''); setPassword('') }
      setDelError(e.message)
    } finally {
      setDeleting('')
    }
  }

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

  if (!password) return <Login onOk={setPassword} />

  const busy = queue.some((q) => q.status === 'uploading')
  const readyCount = queue.filter((q) => q.status === 'ready' || q.status === 'error').length

  return (
    <section className="section page-top admin">
      <div className="container">
        <div className="admin-head">
          <div>
            <span className="kicker">Dashboard</span>
            <h1 className="page-h1">Manage <em>Media</em></h1>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => { setPwStore(''); setPassword('') }}>Log out</button>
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
            <p className="muted tiny">Uploads go to folder <code>{CLOUDINARY.folder}/{category}</code>. To delete, use the 🗑 button on any item in the Live gallery below.</p>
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
        {delError && <div className="notice">⚠️ {delError}</div>}
        {!images.length && <p className="muted">Nothing uploaded yet.</p>}
        <div className="admin-thumbs">
          <AnimatePresence>
            {images.map((img) => (
              <motion.figure key={img.key} layout className={deleting === img.key ? 'is-deleting' : ''}
                exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.3 }}>
                <div className="at-media">
                  <img src={img.thumb(300)} alt="" loading="lazy" />
                  {img.type === 'video' && <span className="q-kind">▶</span>}
                  <button className="at-del" onClick={() => remove(img)} disabled={!!deleting} title="Delete permanently" aria-label="Delete permanently">
                    {deleting === img.key ? <span className="at-spin" /> : (
                      <svg viewBox="0 0 24 24"><path d="M9 3h6l1 2h4v2H4V5h4l1-2zm-3 6h12l-1 12H7L6 9zm4 2v8h2v-8h-2zm4 0v8h2v-8h-2z" /></svg>
                    )}
                  </button>
                </div>
                <figcaption>
                  <b>{CATEGORIES.find((c) => c.id === img.category)?.label || img.category}</b>
                  {img.caption && <span>{img.caption}</span>}
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
