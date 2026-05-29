export function CoupleSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-muted-foreground tracking-widest uppercase text-sm mb-2">
            Bismillahirrahmanirrahim
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
            Mempelai
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan 
            acara pernikahan putra-putri kami.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
              <div className="w-full h-full bg-secondary flex items-center justify-center">
                <span className="font-display text-6xl text-primary/50">A</span>
              </div>
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2">
              Andi Pratama
            </h3>
            <p className="text-muted-foreground mb-4">
              Putra dari
            </p>
            <p className="text-foreground">
              Bapak H. Ahmad Pratama<br />
              & Ibu Hj. Siti Aminah
            </p>
          </div>

          <div className="text-center">
            <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
              <div className="w-full h-full bg-secondary flex items-center justify-center">
                <span className="font-display text-6xl text-primary/50">B</span>
              </div>
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2">
              Bella Permata
            </h3>
            <p className="text-muted-foreground mb-4">
              Putri dari
            </p>
            <p className="text-foreground">
              Bapak H. Bambang Permata<br />
              & Ibu Hj. Dewi Kartini
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
