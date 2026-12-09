import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import { education } from '../data/siteData.js'

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHead num="04" label="EDUCATION" title="Academic" accent="background" />
        <div className="edu-card glass glow reveal">
          <span className="edu-ico"><Icon name="cap" size={30} /></span>
          <div>
            <h3>{education.degree}</h3>
            <p className="edu-status"><i className="dot" /> {education.status}</p>
            <p className="edu-loc"><Icon name="pin" size={16} /> {education.location}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
