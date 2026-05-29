import { Heart } from "lucide-react"

export function FooterSection() {
  return (
    <footer className="py-12 bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-display text-2xl md:text-3xl mb-4">
          Andi & Bella
        </h2>
        
        <p className="text-primary-foreground/70 max-w-md mx-auto mb-6 leading-relaxed">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila 
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
        </p>
        
        <div className="flex items-center justify-center gap-2 text-primary-foreground/50 text-sm">
          <span>Made with</span>
          <Heart className="w-4 h-4 fill-current text-accent" />
          <span>by Andi & Bella</span>
        </div>
        
        <div className="mt-4 text-primary-foreground/40 text-xs">
          &copy; 2025 Wedding Invitation
        </div>
      </div>
    </footer>
  )
}
