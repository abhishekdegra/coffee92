import storefront from '../assets/coffee-92-storefront.webp'
import coffeeBar from '../assets/coffee92-coffee-bar.webp'
import { FEATURED_ITEMS } from './menuData'
import type { GalleryImage } from '../types'

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'storefront', title: 'The yellow storefront', category: 'Café', image: storefront, span: 'col-span-12 md:col-span-7 h-64 sm:h-80' },
  { id: 'coffee-bar', title: 'At the coffee bar', category: 'Coffee', image: coffeeBar, span: 'col-span-12 md:col-span-5 h-64 sm:h-80' },
  ...FEATURED_ITEMS.map(({ id, name, photo }) => ({
    id, title: name, image: photo, category: id === 'garden-panini' ? 'Snack Attack' : 'Coffee',
    span: 'col-span-12 sm:col-span-6 lg:col-span-3 h-64',
  })),
]
