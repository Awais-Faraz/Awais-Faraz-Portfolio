import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import { skillGroups } from '../data/siteData.js'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead num="02" label="SKILLS" title="Technical" accent="toolkit" text="Technologies I use to build AI applications, backends and modern web experiences." />
        <div className="skills-grid">
          {skillGroups.map((g, i) => (
            <div className="skill-card glass reveal" key={g.title} style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="skill-head">
                <span className="ico"><Icon name={g.icon} size={20} /></span>
                <h3>{g.title}</h3>
              </div>
              <div className="chips">
                {g.items.map((s) => <span className="chip" key={s}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
