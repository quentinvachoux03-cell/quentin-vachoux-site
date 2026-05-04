const steps = [
  {
    num: '01',
    title: 'Immersion',
    desc: "Je m'imprègne de vos valeurs, votre culture, vos clients. La stratégie avant la caméra.",
  },
  {
    num: '02',
    title: 'Création',
    desc: "Un tournage fluide qui met vos équipes à l'aise. Chaque plan pensé pour la narration.",
  },
  {
    num: '03',
    title: 'Impact',
    desc: "Une vidéo prête à convertir — optimisée pour la clarté, l'émotion et le format social.",
  },
]

export default function Process() {
  return (
    <div className="qv-process reveal" id="s-process">
      <p className="qv-section-tag">Mon approche</p>

      <div className="qv-process-grid">

        {/* Ligne de connexion — positionnée au niveau des dots */}
        <div className="qv-process-connector" aria-hidden="true">
          <div className="qv-process-line" />
        </div>

        {steps.map((step, i) => (
          <div key={step.num} className={`qv-step-item qv-step-item-${i + 1}`}>
            {/* Dot — au-dessus du numéro, dans la colonne */}
            <div className="qv-step-dot" aria-hidden="true" />
            <p className="qv-step-num">{step.num}</p>
            <div className="qv-step-line" />
            <p className="qv-step-title">{step.title}</p>
            <p className="qv-step-desc">{step.desc}</p>
          </div>
        ))}

      </div>
    </div>
  )
}
