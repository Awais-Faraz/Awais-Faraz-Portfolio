import Icon from './Icon.jsx'
import { profile, navLinks } from '../data/siteData.js'

export default function Footer() {
  const go = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)}>{l.label}</a>
          ))}
        </nav>
        <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
          <Icon name="github" size={18} />
        </a>
      </div>
      <p className="copy">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  )
}
