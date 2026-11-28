import { Star } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { formatPrice, MENU_SECTIONS } from '../data/menuData'

function MenuPrice({ price }: { price: number | undefined }) {
  return price === undefined ? <span className="coffee-unavailable" aria-label="Unavailable">—</span> : formatPrice(price)
}

export function Menu() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  return (
    <div className="coffee-shell coffee-menu" id="menu">
      <nav className="coffee-menu-nav" aria-label="Menu sections">
        {MENU_SECTIONS.map(({ id, title }) => <Link key={id} to={`#${id}`}>{title}</Link>)}
      </nav>
      <p className="coffee-menu-legend"><Star aria-hidden="true" /> House favourites <span>·</span> Prices exclude taxes.</p>

      <div className="coffee-menu-grid">
        {MENU_SECTIONS.map(({ id, title, note, byTemperature, items }) => (
          <section className="coffee-menu-section" key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            {note && <p className="coffee-menu-note">{note}</p>}
            <table aria-labelledby={`${id}-title`}>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Item</span></th>
                  {byTemperature ? <><th scope="col">Iced</th><th scope="col">Hot</th></> : <th scope="col"><span className="sr-only">Price</span></th>}
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} id={item.id}>
                    <th scope="row">
                      {item.name}
                      {item.signature && <><Star className="coffee-menu-star" aria-hidden="true" /><span className="sr-only"> House favourite</span></>}
                      {item.description && <span className="coffee-menu-description">{item.description}</span>}
                    </th>
                    {byTemperature ? (
                      <><td><MenuPrice price={item.iced} /></td><td><MenuPrice price={item.hot} /></td></>
                    ) : <td><MenuPrice price={item.price} /></td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
    </div>
  )
}
