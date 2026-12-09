import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import { projects } from '../data/siteData.js'

function Project({ p, index }) {
  return (
    <article className="project glass reveal" style={{ transitionDelay: `${(index % 3) * 80}ms` }}>
      <div className={`thumb hue-${p.hue}`}>
        <span className="thumb-grid" />
        <span className="thumb-icon"><Icon name={p.icon} size={44} /></span>
        <span className="badge">{p.badge}</span>
        <span className="thumb-num">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="project-body">
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <div className="chips">
          {p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
        </div>
        <div className="project-links">
          {p.github && (
            <a className="btn btn-sm btn-ghost" href={p.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={16} /> View on GitHub
            </a>
          )}
          {p.demo && (
            <a className="btn btn-sm btn-primary" href={p.demo} target="_blank" rel="noopener noreferrer">
              <Icon name="external" size={16} /> Live Demo
            </a>
          )}
          {!p.github && !p.demo && <span className="note">Source link coming soon</span>}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHead num="03" label="PROJECTS" title="Things I've" accent="built" text="Real projects across AI, machine learning, backend development, security and automation." />
        <div className="project-grid">
          {projects.map((p, i) => <Project key={p.name} p={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
