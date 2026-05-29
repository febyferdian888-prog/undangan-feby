"use client"

import { useState } from "react"
import { X } from "lucide-react"

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  // Placeholder images - replace with actual wedding photos
  const images = [
    { id: 1, alt: "Foto 1" },
    { id: 2, alt: "Foto 2" },
    { id: 3, alt: "Foto 3" },
    { id: 4, alt: "Foto 4" },
    { id: 5, alt: "Foto 5" },
    { id: 6, alt: "Foto 6" },
  ]

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-display text-primary mb-2">
            Galeri Kami
          </h2>
          <p className="text-muted-foreground">Momen-momen indah perjalanan kami</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setSelectedImage(index)}
              className="aspect-square overflow-hidden rounded-lg bg-secondary hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <span className="text-muted-foreground text-sm">{image.alt}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-background hover:text-background/80 transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close gallery"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-3xl max-h-[80vh] overflow-hidden rounded-lg bg-secondary">
            <div className="aspect-video flex items-center justify-center">
              <span className="text-muted-foreground">
                {images[selectedImage].alt}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
