import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import { GALLERY_IMAGES } from '../data/galleryData'
import type { GalleryImage } from '../types'

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  function openPhoto(image: GalleryImage) {
    setSelectedImage(image)
    dialogRef.current?.showModal()
  }

  return (
    <section id="gallery" className="coffee-shell coffee-info" aria-label="Café photos">
      <div className="grid grid-cols-12 gap-4 sm:gap-6">
        {GALLERY_IMAGES.map((image) => (
          <button
            key={image.id}
            type="button"
            aria-label={`View ${image.title}`}
            onClick={() => openPhoto(image)}
            className={`coffee-gallery-photo ${image.span}`}
          >
            <img src={image.image} alt="" loading="lazy" decoding="async" />
            <span>{image.title}</span>
          </button>
        ))}
      </div>

      <dialog className="coffee-photo-dialog" ref={dialogRef} onClose={() => setSelectedImage(null)} aria-label={selectedImage?.title ?? 'Photo preview'}>
        <button type="button" aria-label="Close Preview" onClick={() => dialogRef.current?.close()}>
          <X aria-hidden="true" />
        </button>
        {selectedImage && (
          <figure>
            <img src={selectedImage.image} alt={selectedImage.title} />
            <figcaption>{selectedImage.title}</figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}
