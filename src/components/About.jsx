import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import { interests, stats } from '../data/siteData.js'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead num="01" label="ABOUT" title="Learning, building &" accent="shipping AI." />
        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I am a <strong>BS Artificial Intelligence</strong> student in my 3rd semester, based in Pakistan. My journey started with
              curiosity about how machines learn, and it quickly turned into building real projects — from SEO auditing
              platforms and career recommendation tools to local AI assistants powered by open-source language models.
            </p>
            <p>
              I enjoy the full path from idea to working software: designing the backend in Python and FastAPI,
              experimenting with machine learning models, and wrapping them in clean, modern web interfaces.
              I am always improving my skills and looking for the next practical problem to solve.
            </p>
            <div className="interest-grid">
              {interests.map((i) => (
                <div className="interest" key={i.title}>
                  <span className="ico"><Icon name={i.icon} size={18} /></span>
                  <div><h4>{i.title}</h4><p>{i.text}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="stat-grid reveal">
            {stats.map((s) => (
              <div className="stat glass glow" key={s.label}>
                <span className="stat-ico"><Icon name={s.icon} size={22} /></span>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
