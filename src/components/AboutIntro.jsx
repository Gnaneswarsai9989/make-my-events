import { Link } from 'react-router-dom'
import { ABOUT, VALUES } from '../data'
import { SERVICE_COVERS } from '../media'
import Reveal from './Reveal'

/** Home-page "About us" teaser with image collage + values */
export default function AboutIntro() {
  return (
    <section className="section about-intro">
      <div className="container about-grid">
        <Reveal className="about-media">
          <img className="am-main" src={SERVICE_COVERS.wedding(900)} alt="Wedding stage décor" loading="lazy" />
          <img className="am-sub" src={SERVICE_COVERS.pooja(600)} alt="Pooja décor with diyas" loading="lazy" />
          <div className="am-badge glass"><b>7</b><span>Event<br />services</span></div>
        </Reveal>
        <Reveal className="about-copy" delay={0.1}>
          <span className="kicker kicker--left">About us</span>
          <h2 className="h2">Celebrations, <em>thoughtfully</em> designed in Guntur</h2>
          <p>{ABOUT.intro}</p>
          <ul className="value-list">
            {VALUES.map((v) => (
              <li key={v.t}><i>{v.icon}</i><div><b>{v.t}</b><span>{v.d}</span></div></li>
            ))}
          </ul>
          <Link to="/about" className="btn btn-glass">Our story →</Link>
        </Reveal>
      </div>
    </section>
  )
}
