export default function StepCard({ number, icon: Icon, title, description }) {
  return (
    <article className="step-card">
      <div className="step-top">
        <span className="step-number">{number}</span>
        <span className="step-icon"><Icon size={23} /></span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
