"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Envelope } from "@/components/wedding/envelope-icon"

interface OpeningModalProps {
  isOpen: boolean
  onOpen: () => void
  guestName: string
}

export function OpeningModal({ isOpen, onOpen, guestName }: OpeningModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent 
        className="max-w-md bg-card border-border p-0 overflow-hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <div className="relative min-h-[500px] flex flex-col items-center justify-center p-8 text-center">
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
          
          <div className="relative z-10">
            <Envelope className="w-20 h-20 mx-auto mb-6 text-primary" />
            
            <p className="text-muted-foreground tracking-widest uppercase text-xs mb-2">
              Undangan Pernikahan
            </p>
            
            <h1 className="font-display text-4xl text-foreground mb-6">
              Andi & Bella
            </h1>
            
            <p className="text-muted-foreground mb-2">Kepada Yth.</p>
            <p className="font-display text-xl text-foreground mb-8">
              {guestName}
            </p>
            
            <p className="text-muted-foreground text-sm mb-8 max-w-xs mx-auto leading-relaxed">
              Dengan segala kerendahan hati, kami mengundang Anda untuk hadir 
              di hari bahagia kami.
            </p>
            
            <Button onClick={onOpen} size="lg" className="gap-2">
              Buka Undangan
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
