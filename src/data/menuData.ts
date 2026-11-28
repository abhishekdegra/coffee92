import barrelBrew from '../assets/coffee92-barrel-brew.webp'
import spanishLatte from '../assets/coffee92-spanish-latte.webp'
import brownieFrappe from '../assets/coffee92-brownie-frappe.webp'
import panini from '../assets/coffee92-panini.webp'

interface MenuItem {
  id: string
  name: string
  description?: string
  price?: number
  iced?: number
  hot?: number
  signature?: boolean
}

interface MenuSection {
  id: string
  title: string
  note?: string
  byTemperature?: boolean
  items: MenuItem[]
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'specials', title: 'Caffeine Specials',
    items: [
      { id: 'cold-brew-tonic', name: 'Cold Brew Tonic', description: 'Cold brew with tonic water.', price: 200 },
      { id: 'classic-cold-brew', name: 'Classic Cold Brew', price: 200 },
      { id: 'cold-brew-bold', name: 'Cold Brew Bold', price: 200 },
      { id: 'barrel-brew', name: '92° Signature Barrel Brew', price: 250, signature: true },
      { id: 'vietnamese-coffee', name: 'Vietnamese Coffee', description: 'Vietnamese-style drip coffee.', price: 180, signature: true },
      { id: 'coconut-cloud', name: 'Coconut Cloud Coffee', description: 'Chilled coconut water finished with a silky layer of coffee foam.', price: 180 },
      { id: 'mont-blanc', name: 'Mont Blanc', description: 'Cold brew and vanilla cream topped with orange zest.', price: 260 },
      { id: 'aeropress', name: 'AeroPress', description: 'Clean, smooth coffee brewed fresh with the AeroPress.', price: 260 },
      { id: 'affogato', name: 'Classic Affogato', description: 'Vanilla ice cream topped with espresso.', price: 180 },
    ],
  },
  {
    id: 'all-black', title: 'All Black', note: 'Without milk', byTemperature: true,
    items: [
      { id: 'espresso', name: 'Espresso', description: 'Bold and rich.', iced: 110, hot: 110 },
      { id: 'americano', name: 'Americano', description: 'Freshly brewed espresso and water.', iced: 120, hot: 120 },
      { id: 'coconut-americano', name: 'Coconut Americano', description: 'Coconut water topped with espresso.', iced: 160 },
      { id: 'degree-espresso', name: '92° Degree Espresso', description: 'Orange or cranberry.', iced: 160, signature: true },
      { id: 'espresso-fizz', name: 'Espresso Fizz', description: 'Tonic or ginger ale.', iced: 180 },
      { id: 'mint-mojito-espresso', name: 'Mint Mojito Espresso', description: 'Mint mojito topped with espresso.', iced: 180 },
    ],
  },
  {
    id: 'espresso-bar', title: 'Classic Espresso Bar', note: 'With milk', byTemperature: true,
    items: [
      { id: 'cappuccino', name: 'Cappuccino', description: 'Espresso with steamed milk and a thick layer of microfoam.', hot: 140 },
      { id: 'flat-white', name: 'Flat White', description: 'A higher proportion of espresso to milk than a latte.', hot: 140 },
      { id: 'macchiato', name: 'Macchiato', description: 'Espresso with a little foamed milk.', hot: 140 },
      { id: 'latte', name: 'Latte', description: 'Espresso, steamed milk and a thin layer of milk foam.', iced: 140, hot: 140 },
      { id: 'cortado', name: 'Cortado', description: 'Equal parts espresso and steamed milk.', iced: 140, hot: 140 },
      { id: 'spanish-latte', name: 'Spanish Latte', description: 'Espresso, milk and condensed milk.', iced: 160, hot: 160, signature: true },
      { id: 'biscoff-latte', name: 'Biscoff Latte', description: 'Espresso, milk and Biscoff spread.', iced: 180, hot: 180 },
      { id: 'cafe-mocha', name: 'Café Mocha', description: 'Espresso, steamed milk and chocolate.', iced: 160, hot: 160, signature: true },
      { id: 'pumpkin-spice-latte', name: 'Pumpkin Spice Latte', description: 'Espresso with milk and pumpkin spice.', iced: 180, hot: 180 },
    ],
  },
  {
    id: 'frappes', title: 'Frappés', note: 'Blended with ice cream',
    items: [
      { id: 'classic-frappe', name: 'Classic Frappé', price: 160 },
      { id: 'mocha-frappe', name: 'Mocha Frappé', price: 180 },
      { id: 'brownie-frappe', name: 'Brownie Signature Frappé', price: 200, signature: true },
      { id: 'biscoff-frappe', name: 'Crunchy Biscoff Frappé', price: 200 },
    ],
  },
  {
    id: 'snacks', title: 'Snack Attack',
    items: [
      { id: 'garden-panini', name: 'Garden Crunch Panini', description: 'Vegetable-loaded toasted panini with potato wedges.', price: 265 },
      { id: 'paneer-panini', name: 'Paneer Panini', description: 'Crispy paneer in toasted panini bread with potato wedges.', price: 320 },
      { id: 'seoul-cheese-bun', name: 'Seoul Style Cheese Bun', description: 'Sweet and savoury garlic bun.', price: 150 },
      { id: 'bruschetta', name: 'Fresh Tomato Bruschetta Bites', description: '4 pieces.', price: 140 },
      { id: 'cheese-garlic-bread', name: 'Cheese Garlic Bread', description: '4 pieces.', price: 160, signature: true },
      { id: 'open-toast', name: 'Open Toast', description: 'Peanut butter or Nutella, with banana topping.', price: 100 },
      { id: 'sprout-salad', name: 'Veg Sprout Salad', price: 159 },
    ],
  },
  {
    id: 'add-ons', title: 'Add-ons',
    items: [
      { id: 'flavour', name: 'Vanilla / Caramel / Hazelnut / Irish / Coconut', price: 40 },
      { id: 'plant-milk', name: 'Oat Milk / Almond Milk', price: 80 },
      { id: 'cheese', name: 'Cheese', price: 50 },
      { id: 'espresso-shot', name: 'Espresso Shot', price: 50 },
      { id: 'ice-cream-scoop', name: 'Extra Scoop of Ice Cream', price: 30 },
    ],
  },
]

const featuredPhotos = {
  'barrel-brew': { photo: barrelBrew, label: 'Bold & black', caption: 'Our signature barrel brew, served over ice.' },
  'spanish-latte': { photo: spanishLatte, label: 'Smooth & creamy', caption: 'Espresso softened with milk and condensed milk. Hot or iced.' },
  'brownie-frappe': { photo: brownieFrappe, label: 'Blended & chilled', caption: 'A brownie frappé blended with ice cream.' },
  'garden-panini': { photo: panini, label: 'Coffee break bites', caption: 'Toasted, loaded with vegetables and served with potato wedges.' },
}

export const FEATURED_ITEMS = MENU_SECTIONS.flatMap((section) =>
  section.items.flatMap((item) => {
    const feature = featuredPhotos[item.id as keyof typeof featuredPhotos]
    const featuredPrice = item.price ?? item.hot ?? item.iced
    return feature && featuredPrice !== undefined ? [{ ...item, ...feature, featuredPrice, sectionId: section.id }] : []
  }),
)

export const formatPrice = (price: number) => `₹${price}`
