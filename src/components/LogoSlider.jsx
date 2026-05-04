const logos = [
  { src: '/logos/EAST%2064%20Films.png',             alt: 'East 64 Films',       h: 90 },
  { src: '/logos/FOCUS..png',                        alt: 'Focus'                      },
  { src: '/logos/Logo%20Airloop%20la%20plage.png',   alt: 'Airloop'                    },
  { src: '/logos/Logo%20Airpad.png',                 alt: 'Airpad'                     },
  { src: '/logos/kofuchi_logo.png',                  alt: 'Kofuchi'                    },
  { src: '/logos/Logo_Horizontal-White.png',         alt: 'Logo'                       },
  { src: '/logos/Logo_enveloppe_fond_transp.png',    alt: 'Logo'                       },
  { src: '/logos/New-logo.png',                      alt: 'Logo'                       },
  { src: '/logos/unnamed%20(1).png',                 alt: 'Client'                     },
  { src: '/logos/logo%20oberson.webp',              alt: 'Oberson'                    },
]

export default function LogoSlider() {
  return (
    <div className="qv-slider-section">
      <p className="qv-slider-eyebrow">Ils m&apos;ont fait confiance</p>

      <div className="qv-slider-wrap" aria-hidden="true">
        <div className="qv-slider-track">
          {[...logos, ...logos].map((logo, i) => (
            <div className="qv-slider-item" key={i}>
              <img
                src={logo.src}
                alt={logo.alt}
                draggable="false"
                style={logo.h ? { height: `${logo.h}px` } : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
