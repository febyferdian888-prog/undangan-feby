"use client"

import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface OpeningModalProps {
  isOpen: boolean
  onOpen: () => void
  guestName?: string
}

export function OpeningModal({ isOpen, onOpen, guestName = "Tamu Undangan" }: OpeningModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center p-6">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-60 h-60 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative text-center max-w-sm">
        <p className="text-muted-foreground text-sm tracking-widest uppercase mb-6">
          The Wedding of
        </p>

        <h1 className="text-4xl md:text-5xl font-display text-primary mb-2">
          Feby
        </h1>
        
        <div className="flex items-center justify-center gap-3 my-3">
          <div className="h-px w-12 bg-primary/30" />
          <Heart className="w-5 h-5 text-primary fill-primary/20" />
          <div className="h-px w-12 bg-primary/30" />
        </div>

        <h1 className="text-4xl md:text-5xl font-display text-primary mb-8">
          Ferdian
        </h1>

        <div className="mb-8">
          <p className="text-muted-foreground text-sm mb-1">Kepada Yth.</p>
          <p className="text-foreground font-medium">{guestName}</p>
        </div>

        <p className="text-muted-foreground text-sm mb-8">
          Kami mengundang Anda untuk hadir di acara pernikahan kami
        </p>

        <Button onClick={onOpen} size="lg" className="px-8">
          Buka Undangan
        </Button>
      </div>
    </div>
  )
}
