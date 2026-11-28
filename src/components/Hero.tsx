import { Link } from 'react-router-dom'
import coffeeBar from '../assets/coffee92-coffee-bar.webp'
import { SITE_CONFIG } from '../config/site'

export function Hero() {
  return (
    <section className="coffee-hero" aria-labelledby="coffee-hero-title">
      <img className="coffee-hero-photo" src={coffeeBar} alt="Latte with rosetta art and iced cold brew on a café counter" fetchPriority="high" />
      <div className="coffee-shell coffee-hero-content">
        <p className="coffee-kicker">{SITE_CONFIG.name}</p>
        <h1 id="coffee-hero-title">Make time<br className="hidden sm:block" /> for coffee.</h1>
        <p>From a bold 92° Signature Barrel Brew to a creamy Spanish Latte. Stay for a toasted panini.</p>
        <div className="coffee-actions">
          <Link className="coffee-button" to="/menu">Explore the menu</Link>
          <Link className="coffee-button coffee-button-outline" to="/gallery">See the café</Link>
        </div>
      </div>
    </section>
  )
}
