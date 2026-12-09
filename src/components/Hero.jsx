import Icon from './Icon.jsx'
import { profile } from '../data/siteData.js'

export default function Hero() {
  const go = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill reveal in"><i className="dot" /> Open to learning &amp; building</span>
          <h1 className="hero-name reveal in">
            <span>{profile.firstName}</span>
            <span className="grad">{profile.lastName}</span>
          </h1>
          <p className="hero-role reveal in">
            <span className="rule" />
            {profile.roles.map((r, i) => (
              <span key={r}>{r}{i < profile.roles.length - 1 && <em> | </em>}</span>
            ))}
          </p>
          <p className="hero-tag reveal in">{profile.tagline}</p>
          <p className="hero-intro reveal in">{profile.intro}</p>

          <div className="chips reveal in">
            {['Python', 'AI / ML', 'FastAPI', 'Ollama', 'n8n'].map((t) => <span key={t} className="chip">{t}</span>)}
          </div>

          <div className="btn-row reveal in">
            <a href="#projects" className="btn btn-primary" onClick={(e) => go(e, 'projects')}>
              View My Projects <Icon name="arrow" size={18} />
            </a>
            <a href={profile.cv} className="btn btn-ghost" download>
              <Icon name="download" size={18} /> Download CV
            </a>
            <a href={profile.github} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={18} /> GitHub
            </a>
            <a href="#contact" className="btn btn-ghost" onClick={(e) => go(e, 'contact')}>
              <Icon name="mail" size={18} /> Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual reveal in">
          <div className="tilt-bg" />
          <div className="photo-frame">
            <img src={profile.photo} alt="Awais Faraz — AI Developer" width="607" height="759" fetchpriority="high" />
            <span className="photo-dot" />
          </div>
          <div className="float-card fc-1"><Icon name="brain" size={16} /> AI Developer</div>
          <div className="float-card fc-2"><Icon name="python" size={16} /> Python</div>
        </div>
      </div>
      <a href="#about" className="scroll-hint" onClick={(e) => go(e, 'about')}>SCROLL TO EXPLORE</a>
    </section>
  )
}
