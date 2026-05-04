const clients = ['Oberson', 'Airpad', 'Rhône Dental', 'Lapo', 'Susho']

export default function Trust() {
  return (
    <div className="qv-trust reveal">
      <span className="qv-trust-label">Ils m&apos;ont fait confiance</span>
      <div className="qv-logos">
        {clients.map(name => (
          <span key={name} className="qv-logo-item">{name}</span>
        ))}
      </div>
    </div>
  )
}
