import '../styles/SectionTitle.css'

export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {subtitle && <p className="subtitle">{subtitle}</p>}
      <div className="title-underline"></div>
    </div>
  )
}
