import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import { journey } from '../data/siteData.js'

export default function Journey() {
  return (
    <section className="section" id="journey">
      <div className="container">
        <SectionHead num="05" label="JOURNEY" title="My development" accent="journey" text="How I'm growing as an AI student and independent project builder." />
        <div className="timeline">
          {journey.map((j, i) => (
            <div className="t-item reveal" key={j.title} style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="t-node"><Icon name={j.icon} size={16} /></span>
              <div className="t-card glass">
                <h3>{j.title}</h3>
                <span className="t-sub">{j.sub}</span>
                <p>{j.text}</p>
                <div className="chips">{j.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
