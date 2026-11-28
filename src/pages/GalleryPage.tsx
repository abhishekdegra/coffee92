import { Gallery } from '../components/Gallery'

export function GalleryPage() {
  return (
    <div className="coffee-page">
      <header className="coffee-shell coffee-page-heading">
        <p className="coffee-kicker">Coffee 92</p>
        <h1>Inside the café.</h1>
        <p>The yellow storefront, a closer look at our coffee, and a few bites from the menu.</p>
      </header>
      <Gallery />
    </div>
  )
}
