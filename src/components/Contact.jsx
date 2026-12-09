import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import { profile } from '../data/siteData.js'

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHead num="06" label="CONTACT" title="Get in" accent="touch" />
        <div className="contact-card glass glow reveal">
          <h2 className="contact-title">Let&apos;s Build <span className="grad">Something Intelligent</span> Together.</h2>
          <p className="lead">
            I&apos;m always happy to talk about AI, machine learning, automation and new project ideas.
            Reach out for collaborations, opportunities, or just to say hello.
          </p>
          <div className="btn-row center">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <Icon name="mail" size={18} /> {profile.email}
            </a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={18} /> GitHub
            </a>
            {profile.linkedin ? (
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" size={18} /> LinkedIn
              </a>
            ) : (
              <span className="btn btn-ghost disabled" aria-disabled="true" title="Add your LinkedIn URL in src/data/siteData.js">
                <Icon name="linkedin" size={18} /> LinkedIn (coming soon)
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
