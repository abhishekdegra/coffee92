import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { FEATURED_ITEMS, formatPrice } from '../data/menuData'
import storefront from '../assets/coffee-92-storefront.webp'

export function HomePage() {
  return (
    <div className="coffee-page coffee-home">
      <Hero />

      <section className="coffee-shell coffee-featured" aria-labelledby="coffee-featured-heading">
        <div className="coffee-section-heading">
          <div>
            <p className="coffee-kicker">On the menu</p>
            <h2 id="coffee-featured-heading">Pick your first pour.</h2>
          </div>
          <Link className="coffee-text-link" to="/menu">View the full menu</Link>
        </div>
        <div className="coffee-feature-grid">
          {FEATURED_ITEMS.map((item) => (
            <Link className="coffee-feature" to={`/menu#${item.id}`} key={item.id}>
              <img src={item.photo} alt="" loading="lazy" decoding="async" />
              <div className="coffee-feature-content">
                <span className="coffee-feature-label">{item.label}</span>
                <div className="coffee-feature-title">
                  <h3>{item.name}</h3>
                  <span>{formatPrice(item.featuredPrice)}</span>
                </div>
                <p>{item.caption}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="coffee-shell coffee-visit" aria-labelledby="coffee-visit-heading">
        <img src={storefront} alt="Coffee 92’s yellow storefront and open café entrance" loading="lazy" decoding="async" />
        <div>
          <p className="coffee-kicker">The café</p>
          <h2 id="coffee-visit-heading">Look for the yellow awning.</h2>
          <p>Take a seat, order your usual, or try something new from the coffee bar.</p>
          <Link className="coffee-text-link" to="/story">Get to know Coffee 92</Link>
        </div>
      </section>
    </div>
  )
}
