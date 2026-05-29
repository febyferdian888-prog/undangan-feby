import { Heart } from "lucide-react"

export function FooterSection() {
  return (
    <footer className="py-12 px-4 bg-primary text-primary-foreground">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-display mb-4">
          Feby & Ferdian
        </h2>
        
        <p className="text-primary-foreground/80 text-sm mb-6 max-w-md mx-auto">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada
          kami.
        </p>

        <div className="flex items-center justify-center gap-2 text-primary-foreground/60 text-sm">
          <span>Made with</span>
          <Heart className="w-4 h-4 fill-current" />
          <span>Feby & Ferdian</span>
        </div>

        <p className="text-primary-foreground/40 text-xs mt-4">
          14 Februari 2025
        </p>
      </div>
    </footer>
  )
}
