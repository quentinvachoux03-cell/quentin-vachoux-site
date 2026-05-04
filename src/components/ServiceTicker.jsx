const services = [
  'Création de Contenus',
  'Gestion des Ads',
  'Stratégie',
  'Storytelling',
  'Consulting',
  'Instagram',
  'TikTok',
  'Cinématique',
  'Pub',
  'Social Media',
  'Campagne',
]

const SEP = <span className="qv-ticker-dot" aria-hidden="true">•</span>

export default function ServiceTicker() {
  const items = [...services, ...services] // double pour loop parfait

  return (
    <div className="qv-ticker-wrap" aria-hidden="true">
      <div className="qv-ticker-track">
        {items.map((s, i) => (
          <span className="qv-ticker-item" key={i}>
            {s}{SEP}
          </span>
        ))}
      </div>
    </div>
  )
}
