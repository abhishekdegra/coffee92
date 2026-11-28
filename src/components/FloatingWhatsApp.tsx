import { WhatsAppIcon } from './ui/WhatsAppIcon'
import { SITE_CONFIG } from '../config/site'

export function FloatingWhatsApp() {
  const url = SITE_CONFIG.buildWhatsAppUrl(`Hello ${SITE_CONFIG.name}! I have a question about the café.`)
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${SITE_CONFIG.name}`}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 grid place-items-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#101411] shadow-lg border border-white/25 transition-colors"
    >
      <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
    </a>
  )
}
