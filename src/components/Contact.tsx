import storefront from '../assets/coffee-92-storefront.webp'
import { SITE_CONFIG } from '../config/site'

export function Contact() {
  const whatsapp = SITE_CONFIG.buildWhatsAppUrl(`Hello ${SITE_CONFIG.name}, could you share your hours and directions?`)

  return (
    <section className="coffee-shell coffee-info">
      <div className="coffee-visit">
        <img src={storefront} alt="Coffee 92’s storefront with yellow striped awning" />
        <div>
          <h2>Talk to the café.</h2>
          <p>Have a question about the menu or a visit? Get in touch before you head over.</p>
          <div className="coffee-actions">
            <a className="coffee-button" href={whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <div className="coffee-actions">
            <a className="coffee-text-link" href={`tel:${SITE_CONFIG.phoneTel}`}>{SITE_CONFIG.phoneDisplay}</a>
            <a className="coffee-text-link" href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
