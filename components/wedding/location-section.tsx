import { Button } from "@/components/ui/button"
import { MapPin, Navigation } from "lucide-react"

export function LocationSection() {
  const openGoogleMaps = () => {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=Grand+Ballroom+Hotel+Mulia+Jakarta",
      "_blank"
    )
  }

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-muted-foreground tracking-widest uppercase text-sm mb-2">
            Lokasi
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground">
            Peta Lokasi
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-lg overflow-hidden shadow-md border border-border">
            <div className="aspect-video bg-muted flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-display text-xl text-foreground mb-2">
                  Grand Ballroom Hotel Mulia
                </h3>
                <p className="text-muted-foreground mb-2">
                  Jl. Asia Afrika, Gelora, Tanah Abang
                </p>
                <p className="text-muted-foreground">
                  Jakarta Pusat, DKI Jakarta 10270
                </p>
              </div>
            </div>
            
            <div className="p-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={openGoogleMaps} className="gap-2">
                <Navigation className="w-4 h-4" />
                Buka di Google Maps
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
