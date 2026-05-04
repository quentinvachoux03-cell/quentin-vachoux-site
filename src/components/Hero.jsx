const VIMEO_SRC = 'https://player.vimeo.com/video/1189097310?background=1&autoplay=1&loop=1&muted=1&quality=2160p'

export default function Hero() {
  return (
    <div className="qv-hero">
      <div className="qv-hero-bg" />

      {/* Fond vidéo Vimeo — couvre tout le hero */}
      <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:1 }}>
        <iframe
          src={VIMEO_SRC}
          allow="autoplay; fullscreen"
          style={{
            position: 'absolute',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'max(100vw, calc(100vh * 16 / 9))',
            height: 'max(100vh, calc(100vw * 9 / 16))',
            border: 'none',
            pointerEvents: 'none',
          }}
          title="hero background"
        />
      </div>

      <div className="qv-hero-overlay" style={{ zIndex:2 }} />
      <div className="qv-hero-content" style={{ zIndex:3 }}>
        <p className="qv-hero-tag">Filmmaker · Community Manager · Swiss</p>
        <h1 className="qv-hero-title">
          Transformez votre communication<br />
          en une <em>expérience humaine &amp; impactante.</em>
        </h1>
        <div className="qv-hero-actions">
          <a className="qv-cta-btn" href="#s-contact">Lancer votre projet</a>
        </div>
      </div>
    </div>
  )
}
