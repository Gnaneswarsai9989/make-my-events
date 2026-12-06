import { ABOUT, VALUES } from '../data'
import { BUSINESS } from '../config'
import { SERVICE_COVERS } from '../media'
import Reveal from './Reveal'

/** About page: story + mission + values */
export default function Values() {
  return (
    <section className="section">
      <div className="container about-grid">
        <Reveal className="about-copy">
          <span className="kicker kicker--left">Our story</span>
          <h2 className="h2">Designing moments that <em>matter</em></h2>
          {ABOUT.story.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <blockquote className="mission glass">
            <small>Our mission</small>
            {ABOUT.mission}
            <cite>— {BUSINESS.owner}, Make My Events</cite>
          </blockquote>
        </Reveal>
        <Reveal className="about-media" delay={0.1}>
          <img className="am-main" src={SERVICE_COVERS.saree(900)} alt="Saree function stage" loading="lazy" />
          <img className="am-sub" src={SERVICE_COVERS.flowers(600)} alt="Bridal flower jewellery" loading="lazy" />
        </Reveal>
      </div>
      <div className="container values-grid">
        {VALUES.map((v, i) => (
          <Reveal key={v.t} className="value-card glass" delay={i * 0.08}>
            <i>{v.icon}</i>
            <h3>{v.t}</h3>
            <p>{v.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
