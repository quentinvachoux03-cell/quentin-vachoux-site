import './VideoPlaceholder.css'

/**
 * Emplacement vidéo — remplace ce composant par une vraie vidéo ou iframe.
 *
 * Exemple hero (vidéo locale) :
 *   <video autoPlay muted loop playsInline style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover' }}>
 *     <source src="/videos/hero.mp4" type="video/mp4" />
 *   </video>
 *
 * Exemple showreel / popup (Vimeo / YouTube) :
 *   <iframe src="https://player.vimeo.com/video/TONID?autoplay=1&muted=1"
 *     width="100%" height="100%" frameBorder="0" allowFullScreen />
 */
export default function VideoPlaceholder({ label = 'VIDÉO', hint, style }) {
  return (
    <div className="video-placeholder" style={style}>
      <div className="video-placeholder__inner">
        <span className="video-placeholder__icon">▶</span>
        <p className="video-placeholder__label">{label}</p>
        {hint && <code className="video-placeholder__hint">{hint}</code>}
      </div>
    </div>
  )
}
