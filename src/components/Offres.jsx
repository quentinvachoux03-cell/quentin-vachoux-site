import { useState, useEffect, useRef } from 'react'
import VideoPlaceholder from './VideoPlaceholder'

const popups = {
  brand: {
    youtubeId: 'zUdvNLlpkZY',
    type: '01 · Brand Film',
    title: 'Film de marque commercial',
    pitch: "Un brand film, c'est votre meilleur argument. Pas une pub — un document d'identité. Il dit qui vous êtes avant même que vous parliez. Il convainc là où les mots ne suffisent plus.",
    benefits: [
      'Une présence mémorable et immédiatement différenciante',
      'Un contenu premium réutilisable sur tous vos canaux',
      'Crédibilité instantanée auprès de vos prospects',
      'Un outil de closing que vos équipes adoreront',
      'Une image à la hauteur de votre ambition',
    ],
  },
  social: {
    videoLabel: 'VIDÉO — Content Partner (9:16)',
    youtubeId: 'MOJa5rTMxPQ',
    type: '02 · Content Partner',
    title: 'Social Media & Community Management',
    pitch: "Publier régulièrement, avec cohérence et intention, c'est un métier à plein temps. Les entreprises qui performent sur les réseaux ne postent pas — elles racontent. C'est exactement ce que je fais pour vous.",
    benefits: [
      'Une communauté qui grandit mois après mois',
      'Contenus 9:16 filmés et montés chaque mois',
      'Stratégie éditoriale claire et assumée',
      'Zéro stress : je gère tout, vous approuvez',
      'Une image professionnelle qui inspire confiance',
    ],
  },
  ecosystem: {
    videoLabel: 'VIDÉO — Ecosystem Builder',
    videoHint: '<iframe src="https://player.vimeo.com/video/ID_ECOSYSTEM?autoplay=1" allowFullScreen />',
    type: '03 · Ecosystem Builder',
    title: 'La Solution Totale',
    pitch: "L'offre ultime pour les entreprises qui veulent automatiser leur croissance. En plus d'une présence sociale complète, je bâtis votre infrastructure technologique pour que votre business tourne seul pendant que votre image rayonne.",
    benefits: [
      'Web Design Haute Performance — site vitrine ou e-commerce optimisé pour la conversion',
      'Intelligence Artificielle & Automatisation — agents IA et workflows qui suppriment les tâches répétitives',
      'Synergie Totale — vos contenus alimentent directement un tunnel de vente automatisé et performant',
      'Visibilité + Productivité — vous ne gagnez plus seulement en image, vous gagnez en temps',
      'Un seul partenaire, une stratégie cohérente, des résultats mesurables',
    ],
  },
}

export default function Offres() {
  const [active, setActive] = useState(null)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [videoPaused, setVideoPaused] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') { setActive(null); setVideoPlaying(false) } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : ''
    if (!active) setVideoPlaying(false)
  }, [active])

  useEffect(() => {
    if (videoPlaying && videoRef.current) {
      videoRef.current.play().catch(() => {})
      const v = videoRef.current
      const onPause = () => setVideoPaused(true)
      const onPlay  = () => setVideoPaused(false)
      v.addEventListener('pause', onPause)
      v.addEventListener('play',  onPlay)
      return () => { v.removeEventListener('pause', onPause); v.removeEventListener('play', onPlay) }
    }
  }, [videoPlaying])

  const popup = active ? popups[active] : null
  const closePopup = () => { setActive(null); setVideoPlaying(false) }

  return (
    <div className="qv-offres-wrap" id="s-offres">
      <div className="qv-offres">

        {/* ── Brand Film ── */}
        <div className="qv-offre-card reveal">
          <div className="qv-offre-bg qv-bg1" />
          <div className="qv-offre-dim" />
          <div className="qv-offre-content">
            <span className="qv-offre-num">01 / Commercial</span>
            <div>
              <p className="qv-offre-name">Brand Film</p>
              <p className="qv-offre-desc">
                Un film qui raconte l&apos;âme de votre marque. Narration documentaire,
                regard cinématique, déclinaisons sociales incluses.
              </p>
              <button className="qv-offre-btn" onClick={() => setActive('brand')}>Regarder</button>
            </div>
          </div>
        </div>

        {/* ── Content Partner ── */}
        <div className="qv-offre-card reveal reveal-d2">
          <div className="qv-offre-bg qv-bg2" />
          <div className="qv-offre-dim" />
          <div className="qv-offre-content">
            <span className="qv-offre-num">02 / Social Media</span>
            <div>
              <p className="qv-offre-name">Content Partner</p>
              <p className="qv-offre-desc">
                Stratégie, tournage mensuel, montage et gestion des réseaux.
                Vous vous concentrez sur votre métier — je gère votre image.
              </p>
              <button className="qv-offre-btn" onClick={() => setActive('social')}>Regarder</button>
            </div>
          </div>
        </div>

        {/* ── Ecosystem Builder — Coming Soon ── */}
        <div className="qv-offre-card qv-offre-soon reveal reveal-d3">
          <div className="qv-offre-bg qv-bg3" />
          <div className="qv-offre-dim" />
          <div className="qv-offre-content">
            <span className="qv-offre-num">03 / Ecosystem Builder</span>
            <div>
              <p className="qv-offre-name">La Solution<br />Totale</p>
              <p className="qv-offre-desc">
                Site web, réseaux sociaux et intelligence artificielle réunis
                en une seule stratégie. Votre business automatisé, votre image rayonnante.
              </p>
              <span className="qv-offre-coming">Bientôt disponible</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Popup overlay ── */}
      {popup && (
        <div
          className="qv-offres-overlay open"
          onClick={closePopup}
        >
          <div className="qv-popup" onClick={e => e.stopPropagation()}>
            <button className="qv-popup-close" onClick={closePopup}>×</button>

            <div className="qv-popup-screen">
              {popup.youtubeId ? (
                /* ── YouTube embed ── */
                <div
                  className={`qv-popup-player${videoPlaying ? ' playing' : ''}`}
                  onClick={!videoPlaying ? () => setVideoPlaying(true) : undefined}
                >
                  {!videoPlaying ? (
                    <>
                      <img
                        className="qv-popup-thumb"
                        src={`https://img.youtube.com/vi/${popup.youtubeId}/maxresdefault.jpg`}
                        alt="miniature"
                        style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:.6 }}
                      />
                      <div className="qv-popup-play-wrap">
                        <div className="qv-popup-play-btn">
                          <div className="qv-popup-play-tri" />
                        </div>
                        <span className="qv-popup-play-lbl">Regarder</span>
                      </div>
                    </>
                  ) : (
                    <iframe
                      src={`https://www.youtube.com/embed/${popup.youtubeId}?autoplay=1&rel=0&vq=hd2160&modestbranding=1`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ position:'absolute', inset:0, width:'100%', height:'100%', border:'none' }}
                      title={popup.title}
                    />
                  )}
                </div>
              ) : popup.videoSrc ? (
                /* ── Vidéo locale ── */
                <div
                  className={`qv-popup-player${videoPlaying ? ' playing' : ''}`}
                  onClick={!videoPlaying ? () => setVideoPlaying(true) : undefined}
                >
                  {!videoPlaying && (
                    <>
                      <video
                        className="qv-popup-thumb"
                        src={`${popup.videoSrc}#t=0.001`}
                        preload="metadata"
                        muted playsInline
                      />
                      <div className="qv-popup-play-wrap">
                        <div className="qv-popup-play-btn"><div className="qv-popup-play-tri" /></div>
                        <span className="qv-popup-play-lbl">Regarder</span>
                      </div>
                    </>
                  )}
                  {videoPlaying && (
                    <>
                      <video ref={videoRef} className="qv-popup-embed" src={popup.videoSrc} controls playsInline />
                      {videoPaused && (
                        <div className="qv-popup-pause-overlay" onClick={() => videoRef.current?.play()}>
                          <video className="qv-popup-thumb" src={`${popup.videoSrc}#t=0.001`} preload="metadata" muted playsInline />
                          <div className="qv-popup-play-wrap">
                            <div className="qv-popup-play-btn"><div className="qv-popup-play-tri" /></div>
                            <span className="qv-popup-play-lbl">Reprendre</span>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : (
                /* ── Placeholder ── */
                <VideoPlaceholder
                  label={popup.videoLabel}
                  hint={popup.videoHint}
                  style={{ width:'100%', height:'100%', aspectRatio:'unset' }}
                />
              )}
            </div>

            <div className="qv-popup-body">
              <p className="qv-popup-type">{popup.type}</p>
              <p className="qv-popup-title">{popup.title}</p>
              <p className="qv-popup-pitch">{popup.pitch}</p>
              <ul className="qv-popup-benefits">
                {popup.benefits.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
              <a
                href="#s-contact"
                className="qv-popup-cta"
                onClick={closePopup}
              >
                Démarrer ce projet →
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
