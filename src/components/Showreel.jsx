const YOUTUBE_ID = '_rKPtXokWyA'

export default function Showreel({ playing, onToggle }) {
  return (
    <div className="qv-showreel" id="s-showreel">
      <p className="qv-section-tag reveal">Showreel 2026</p>

      <div className="qv-showreel-split">

        {/* ── Vidéo — colonne gauche ── */}
        <div className="qv-reel-box reveal">

          {/* Miniature + bouton play — masqués dès que playing */}
          <img
            className={`qv-reel-thumbnail${playing ? ' hidden' : ''}`}
            src={`https://img.youtube.com/vi/${YOUTUBE_ID}/maxresdefault.jpg`}
            alt="Showreel 2026"
          />
          {!playing && (
            <div className="qv-reel-inner" onClick={onToggle} role="button" tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && onToggle()}>
              <div className="qv-reel-play"><div className="qv-reel-tri" /></div>
              <span className="qv-reel-label">Regarder</span>
            </div>
          )}

          {/* iframe YouTube — s'affiche dans le même cadre */}
          {playing && (
            <iframe
              className="qv-reel-embed-yt"
              src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&vq=hd2160&modestbranding=1`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Showreel 2026"
            />
          )}
        </div>

        {/* ── Pitch marketing — colonne droite ── */}
        <div className="qv-reel-pitch reveal reveal-d1">
          <p className="qv-pitch-tag">Filmmaker · CM · Suisse</p>
          <h2 className="qv-pitch-title">
            Votre image,<br />racontée avec intention.
          </h2>
          <p className="qv-pitch-body">
            Je crée des contenus qui ne ressemblent pas à tout le monde —
            parce que votre marque ne ressemble à personne. Du brand film
            signature au contenu social mensuel, chaque projet est pensé pour marquer.
          </p>
          <ul className="qv-pitch-list">
            <li>Regard cinématographique sur chaque projet</li>
            <li>Narration documentaire &amp; storytelling impactant</li>
            <li>Conception, tournage et montage en main propre</li>
            <li>Formats 16:9, 9:16, 1:1 — tous canaux</li>
            <li>Basé en Suisse, disponible à l&apos;international</li>
          </ul>
          <a href="#s-contact" className="qv-cta-btn">Démarrer un projet</a>
        </div>

      </div>
    </div>
  )
}
