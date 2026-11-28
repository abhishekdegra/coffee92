import { Menu } from '../components/Menu'
import barrelBrew from '../assets/coffee92-barrel-brew.webp'
import { SITE_CONFIG } from '../config/site'

export function MenuPage() {
  return (
    <div className="coffee-page">
      <header className="coffee-shell coffee-page-heading coffee-menu-intro">
        <div>
          <p className="coffee-kicker">{SITE_CONFIG.name}</p>
          <h1>Café menu</h1>
          <p>Signature brews, espresso hot or iced, ice-cream frappés and something to snack on.</p>
        </div>
        <figure>
          <img src={barrelBrew} alt="Cold brew over ice in a short glass" />
          <figcaption>92° Signature Barrel Brew</figcaption>
        </figure>
      </header>
      <Menu />
    </div>
  )
}
