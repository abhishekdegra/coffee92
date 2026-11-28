import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Coffee, CupSoda, GlassWater, Plus, Sparkles, Star, Utensils } from 'lucide-react'
import { FEATURED_ITEMS, formatPrice, MENU_SECTIONS } from '../data/menuData'
import { AnimatedSection } from './ui/AnimatedSection'
import { GoldDivider } from './ui/GoldDivider'
import coffeeBar from '../assets/coffee92-coffee-bar.webp'

const categoryIcons: Record<string, typeof Coffee> = {
  'all-black': GlassWater,
  frappes: CupSoda,
  snacks: Utensils,
  'add-ons': Plus,
}

const categories = [
  { id: 'all', title: 'Full Menu', icon: Sparkles },
  ...MENU_SECTIONS.map(({ id, title }) => ({ id, title, icon: categoryIcons[id] ?? Coffee })),
]

function MenuPrice({ price }: { price: number | undefined }) {
  return price === undefined ? <span aria-label="Unavailable">—</span> : formatPrice(price)
}

export function Menu() {
  const { hash } = useLocation()
  const [activeCategory, setActiveCategory] = useState('all')
  const sections = MENU_SECTIONS.filter(({ id }) => activeCategory === 'all' || id === activeCategory)

  useEffect(() => {
    if (!hash) return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  return (
    <AnimatedSection id="menu" className="py-16 md:py-24 bg-[#0c0e12] relative">
      <div className="coffee-menu relative">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <img className="coffee-menu-banner" src={coffeeBar} alt="Latte and iced cold brew at the coffee bar" loading="lazy" decoding="async" />
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#edebe6] mt-7">Coffee &amp; bites</h2>
          <GoldDivider className="my-5" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3" role="group" aria-label="Filter menu">
          {categories.map(({ id, title, icon: Icon }) => {
            const active = id === activeCategory
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveCategory(id)}
                aria-pressed={active}
                className={`menu-tab-btn relative px-3 sm:px-5 py-2.5 text-xs uppercase tracking-wider font-sans font-medium cursor-pointer ${active
                  ? 'is-active text-[#08090b] font-semibold'
                  : 'text-[#c8cbd5] hover:text-[#d4af37] bg-[#12151b]/70 border border-[#d4af37]/20 hover:border-[#d4af37]/50'}`}
              >
                {active && (
                  <motion.span
                    layoutId="activeMenuTab"
                    className="absolute inset-0 bg-gradient-to-r from-[#d4af37] via-[#e5c77a] to-[#b88646] shadow-[0_4px_20px_rgba(212,175,55,0.35)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {title}
                </span>
              </button>
            )
          })}
        </div>
        <p className="coffee-menu-legend"><Star aria-hidden="true" /> House favourites <span>·</span> Prices exclude taxes.</p>

        <div className={`coffee-menu-grid${sections.length === 1 ? ' coffee-menu-grid-single' : ''}`}>
          {sections.map(({ id, title, note, byTemperature, items }) => {
            const feature = FEATURED_ITEMS.find((item) => item.sectionId === id)
            return (
              <section className="coffee-menu-section dish-card" key={id} id={id} aria-labelledby={`${id}-title`}>
                <header>
                  <div>
                    <h3 id={`${id}-title`}>{title}</h3>
                    {note && <p className="coffee-menu-note">{note}</p>}
                  </div>
                  {feature && <img src={feature.photo} alt={feature.name} loading="lazy" decoding="async" />}
                </header>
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
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
