const YT_PARAMS = 'autoplay=1&mute=1&loop=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&playsinline=1&fs=0&cc_load_policy=0'
const VM_PARAMS = 'background=1&autoplay=1&loop=1&muted=1'

const items = [
  {
    tag: 'Instagram',
    delay: '',
    href: 'https://www.instagram.com/quentinvachoux/',
    vimeoId: '1189118231',
  },
  {
    tag: 'TikTok',
    delay: 'reveal-d2',
    href: 'https://www.tiktok.com/@quentinvachoux',
    vimeoId: '1189101531',
  },
  {
    tag: 'LinkedIn',
    delay: 'reveal-d3',
    href: 'https://www.linkedin.com/in/quentin-vachoux-bb253a180/',
    vimeoId: '1189113878',
    videoShift: '-25%', /* 0% = top, -50% = centre, valeur entre les deux */
  },
]

export default function Portfolio() {
  return (
    <div className="qv-portfolio">
      {items.map(({ tag, delay, href, youtubeId, vimeoId, videoShift }) => (
        <div key={tag} className={`qv-port-item reveal ${delay}`}>

          {/* Fond vidéo — Vimeo ou YouTube */}
          <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:1 }}>
            <iframe
              src={vimeoId
                ? `https://player.vimeo.com/video/${vimeoId}?${VM_PARAMS}`
                : `https://www.youtube.com/embed/${youtubeId}?${YT_PARAMS}&playlist=${youtubeId}`}
              allow="autoplay; encrypted-media"
              style={{
                position: 'absolute',
                top: '50%', left: '50%',
                transform: `translate(-50%, ${videoShift ?? '-50%'})`,
                width: 'calc(100% * 256 / 81)',  /* zoom pour éliminer les barres noires */
                height: 'calc(100% * 256 / 81)',
                border: 'none',
                pointerEvents: 'none',
              }}
              title={`${tag} background`}
            />
          </div>

          <div className="qv-port-dim" />
          <div className="qv-port-label">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="qv-port-tag"
              aria-label={`Voir le profil ${tag}`}
            >
              {tag}
            </a>
          </div>
        </div>
      ))}
    </div>
  )
}
