import { MapPin, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function LocationSection() {
  const location = {
    name: "Gedung Serbaguna",
    address: "Jl. Contoh No. 456, Kelurahan, Kecamatan, Kota 12345",
    mapsUrl: "https://maps.google.com",
  }

  return (
    <section className="py-16 px-4 bg-secondary/30">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-display text-primary mb-2">
            Lokasi Acara
          </h2>
          <p className="text-muted-foreground">Temukan kami di lokasi berikut</p>
        </div>

        <Card className="border-primary/10 overflow-hidden">
          {/* Map placeholder */}
          <div className="aspect-video bg-muted flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Peta Lokasi</p>
            </div>
          </div>

          <CardContent className="p-6 text-center">
            <h3 className="font-display text-lg text-foreground mb-2">
              {location.name}
            </h3>
            <p className="text-muted-foreground text-sm mb-4">{location.address}</p>
            <Button asChild variant="outline">
              <a
                href={location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                Buka di Google Maps
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
