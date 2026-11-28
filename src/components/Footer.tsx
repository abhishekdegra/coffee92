import { Link } from 'react-router-dom'
import { SITE_CONFIG } from '../config/site'

export function Footer() {
  return (
    <footer className="coffee-footer">
      <div className="coffee-shell coffee-footer-inner">
        <div>
          <Link to="/"><strong>{SITE_CONFIG.name}</strong></Link>
          <p>Coffee bar &amp; café</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link to="/menu">Menu</Link>
          <Link to="/story">Our café</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/reservation">Table request</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  )
}
