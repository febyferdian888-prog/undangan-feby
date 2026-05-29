import { Heart } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-secondary/50 to-background">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
      </div>
      
      <div className="relative text-center max-w-2xl mx-auto">
        <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
          The Wedding of
        </p>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-primary mb-4">
          Feby
        </h1>
        
        <div className="flex items-center justify-center gap-4 my-4">
          <div className="h-px w-16 bg-primary/30" />
          <Heart className="w-6 h-6 text-primary fill-primary/20" />
          <div className="h-px w-16 bg-primary/30" />
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-primary mb-8">
          Ferdian
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground font-serif">
          14 Februari 2025
        </p>
        
        <div className="mt-12 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full mx-auto flex justify-center pt-2">
            <div className="w-1 h-2 bg-primary/50 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
