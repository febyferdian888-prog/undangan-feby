import { Heart } from "lucide-react"

export function CoupleSection() {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm tracking-widest text-muted-foreground uppercase mb-2">
          Bismillahirrahmanirrahim
        </p>
        <p className="text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed">
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan
          pernikahan kami
        </p>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Bride */}
          <div className="space-y-4">
            <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full bg-secondary overflow-hidden border-4 border-primary/20">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <span className="text-4xl md:text-5xl font-display text-primary">F</span>
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-display text-primary">Feby</h3>
            <p className="text-muted-foreground text-sm">
              Putri dari<br />
              Bapak ... & Ibu ...
            </p>
          </div>

          {/* Groom */}
          <div className="space-y-4">
            <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full bg-secondary overflow-hidden border-4 border-primary/20">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <span className="text-4xl md:text-5xl font-display text-primary">F</span>
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-display text-primary">Ferdian</h3>
            <p className="text-muted-foreground text-sm">
              Putra dari<br />
              Bapak ... & Ibu ...
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-12">
          <div className="h-px w-20 bg-primary/30" />
          <Heart className="w-5 h-5 text-primary fill-primary/20" />
          <div className="h-px w-20 bg-primary/30" />
        </div>
      </div>
    </section>
  )
}
