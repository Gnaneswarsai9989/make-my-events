import { BUSINESS, fmtPhone } from '../config'

/** "Call" buttons for both main numbers */
export default function CallButtons({ className = 'btn btn-glass' }) {
  return BUSINESS.callPhones.map((p) => (
    <a key={p} href={`tel:+91${p}`} className={className}>
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" /></svg>
      Call {fmtPhone(p)}
    </a>
  ))
}
