export default function SectionHead({ num, label, title, accent, text }) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow">{num} — {label}</span>
      <h2>
        {title} <span className="grad">{accent}</span>
      </h2>
      {text && <p className="lead">{text}</p>}
    </div>
  )
}
