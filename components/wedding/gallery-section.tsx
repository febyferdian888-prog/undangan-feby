"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

const galleryImages = [
  { id: 1, alt: "Foto prewedding 1" },
  { id: 2, alt: "Foto prewedding 2" },
  { id: 3, alt: "Foto prewedding 3" },
  { id: 4, alt: "Foto prewedding 4" },
  { id: 5, alt: "Foto prewedding 5" },
  { id: 6, alt: "Foto prewedding 6" },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedImage(index)
  const closeLightbox = () => setSelectedImage(null)
  
  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length)
    }
  }
  
  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)
    }
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-muted-foreground tracking-widest uppercase text-sm mb-2">
            Galeri
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground">
            Momen Indah Kami
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {galleryImages.map((image, index) => (
            <button
              key={image.id}
              onClick={() => openLightbox(index)}
              className="aspect-square overflow-hidden rounded-lg group cursor-pointer"
            >
              <div className="w-full h-full bg-secondary flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="font-display text-4xl text-primary/30">
                  {image.id}
                </span>
              </div>
            </button>
          ))}
        </div>

        <Dialog open={selectedImage !== null} onOpenChange={closeLightbox}>
          <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
            <div className="relative">
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 p-2 bg-foreground/50 text-primary-foreground rounded-full hover:bg-foreground/70 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-foreground/50 text-primary-foreground rounded-full hover:bg-foreground/70 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-foreground/50 text-primary-foreground rounded-full hover:bg-foreground/70 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              
              <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center">
                <span className="font-display text-6xl text-primary/30">
                  {selectedImage !== null ? galleryImages[selectedImage].id : ""}
                </span>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
