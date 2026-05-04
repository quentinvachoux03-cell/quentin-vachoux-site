import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/contact@quentinvachoux.ch', {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        e.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="qv-contact" id="s-contact">
        <div className="qv-contact-success">
          <p>Message envoyé — je reviens sous 48h.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="qv-contact reveal" id="s-contact">
      <p className="qv-contact-title">On discute ?</p>
      <p className="qv-contact-sub">Parlez-moi de votre projet. Je reviens sous 48h.</p>

      <form onSubmit={handleSubmit}>
        <div className="qv-form-row">
          <div className="qv-field">
            <label htmlFor="prenom">Prénom</label>
            <input type="text" id="prenom" name="prenom" placeholder="Marie" required />
          </div>
          <div className="qv-field">
            <label htmlFor="nom">Nom</label>
            <input type="text" id="nom" name="nom" placeholder="Dupont" required />
          </div>
        </div>

        <div className="qv-form-row">
          <div className="qv-field">
            <label htmlFor="entreprise">Entreprise</label>
            <input type="text" id="entreprise" name="entreprise" placeholder="Acme SA" />
          </div>
          <div className="qv-field">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="hello@acme.ch" required />
          </div>
        </div>

        <div className="qv-choice-section">
          <div className="qv-choice-block">
            <span className="qv-choice-label">Quel est votre objectif ?</span>
            <div className="qv-choice-items">
              <label className="qv-choice-item">
                <input type="checkbox" name="objectif" value="brand-film" />
                <span>Brand Film — film de marque signature</span>
              </label>
              <label className="qv-choice-item">
                <input type="checkbox" name="objectif" value="content-partner" />
                <span>Content Partner — vidéo + gestion réseaux</span>
              </label>
              <label className="qv-choice-item">
                <input type="checkbox" name="objectif" value="ecosystem-builder" />
                <span>Ecosystem Builder — site, réseaux &amp; IA <em className="qv-choice-price">dès 5 000 CHF / mois</em></span>
              </label>
              <label className="qv-choice-item">
                <input type="checkbox" name="objectif" value="autre" />
                <span>Autre — je vous explique</span>
              </label>
            </div>
          </div>
          <div className="qv-choice-block">
            <span className="qv-choice-label">Budget</span>
            <div className="qv-choice-items">
              <label className="qv-choice-item">
                <input type="radio" name="budget" value="1500-3000" />
                <span>1 500 – 3 000 CHF</span>
              </label>
              <label className="qv-choice-item">
                <input type="radio" name="budget" value="3000-5000" />
                <span>3 000 – 5 000 CHF</span>
              </label>
              <label className="qv-choice-item">
                <input type="radio" name="budget" value="5000+" />
                <span>+ 5 000 CHF</span>
              </label>
            </div>
          </div>
        </div>

        <div className="qv-form-row">
          <div className="qv-field" style={{ gridColumn: '1 / -1' }}>
            <label htmlFor="message">Votre projet en quelques mots</label>
            <textarea
              id="message"
              name="message"
              placeholder="Décrivez votre entreprise, vos objectifs, ce que vous imaginez..."
            />
          </div>
        </div>

        <div className="qv-form-row">
          <div className="qv-field">
            <label htmlFor="source">Comment avez-vous découvert Quentin ?</label>
            <select id="source" name="source">
              <option value="">Sélectionner</option>
              <option>Instagram</option>
              <option>TikTok</option>
              <option>LinkedIn</option>
              <option>Recommandation</option>
              <option>Recherche Google</option>
            </select>
          </div>
          <div className="qv-field">
            <label htmlFor="tel">Téléphone (optionnel)</label>
            <input type="tel" id="tel" name="tel" placeholder="+41 76 000 00 00" />
          </div>
        </div>

        {status === 'error' && (
          <p style={{ color: 'var(--orange)', fontSize: '13px', marginBottom: '16px' }}>
            Une erreur est survenue. Réessayez ou écrivez directement à contact@quentinvachoux.ch
          </p>
        )}

        <div className="qv-submit">
          <button type="submit" className="qv-submit-btn" disabled={status === 'sending'}>
            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'}
          </button>
        </div>
      </form>
    </div>
  )
}
