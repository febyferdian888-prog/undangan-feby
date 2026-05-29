export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-foreground/40" />
      </div>
      
      <div className="relative z-10 text-center px-4 py-20">
        <p className="text-primary-foreground/80 tracking-[0.3em] uppercase text-sm mb-4 animate-fade-in">
          The Wedding Of
        </p>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-6">
          Andi & Bella
        </h1>
        
        <div className="flex items-center justify-center gap-4 text-primary-foreground/80 mb-8">
          <span className="w-12 h-px bg-primary-foreground/50" />
          <span className="tracking-widest">15.08.2025</span>
          <span className="w-12 h-px bg-primary-foreground/50" />
        </div>
        
        <p className="text-primary-foreground/70 max-w-md mx-auto leading-relaxed">
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang 
          Bapak/Ibu/Saudara/i untuk hadir dalam acara pernikahan kami.
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg 
          className="w-6 h-6 text-primary-foreground/70" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 14l-7 7m0 0l-7-7m7 7V3" 
          />
        </svg>
      </div>
    </section>
  )
}
