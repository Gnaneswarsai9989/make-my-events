const TEXT = 'We handle every detail · You enjoy every moment'

/** Slim deep-plum scrolling band */
export default function Band() {
  const row = Array.from({ length: 8 }, (_, i) => i)
  return (
    <div className="band" aria-hidden>
      <div className="band-track">
        {[...row, ...row].map((i) => <span key={i}>{TEXT}<i>✦</i></span>)}
      </div>
    </div>
  )
}
