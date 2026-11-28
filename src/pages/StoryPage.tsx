import { Link } from 'react-router-dom'
import storefront from '../assets/coffee-92-storefront.webp'
import { SITE_CONFIG } from '../config/site'

export function StoryPage() {
  return (
    <div className="coffee-page">
      <header className="coffee-shell coffee-page-heading">
        <p className="coffee-kicker">{SITE_CONFIG.name}</p>
        <h1>A café built around coffee.</h1>
        <p>Look for the yellow awning, settle in, and find your next favourite cup.</p>
      </header>
      <section className="coffee-shell coffee-info">
        <div className="coffee-visit">
          <img src={storefront} alt="Coffee 92’s yellow awning and café entrance" />
          <div>
            <h2>From bold brews to creamy classics.</h2>
            <p>Try a cold brew tonic, a Vietnamese drip coffee or a fresh AeroPress. For something creamy, order a Spanish Latte or a Brownie Signature Frappé. There are toasted paninis and garlic bread when you want a bite to go with it.</p>
            <div className="coffee-actions"><Link to="/menu" className="coffee-button">Explore the menu</Link></div>
          </div>
        </div>
      </section>
    </div>
  )
}
