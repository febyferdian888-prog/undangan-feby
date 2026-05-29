import { Calendar, Clock, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function EventSection() {
  const events = [
    {
      title: "Akad Nikah",
      date: "Jumat, 14 Februari 2025",
      time: "08:00 - 10:00 WIB",
      location: "Kediaman Mempelai Wanita",
      address: "Jl. Contoh No. 123, Kota",
    },
    {
      title: "Resepsi",
      date: "Jumat, 14 Februari 2025",
      time: "11:00 - 14:00 WIB",
      location: "Gedung Serbaguna",
      address: "Jl. Contoh No. 456, Kota",
    },
  ]

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-display text-primary mb-2">
            Waktu & Tempat
          </h2>
          <p className="text-muted-foreground">
            Dengan hormat kami mengundang Anda untuk hadir
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event) => (
            <Card key={event.title} className="border-primary/10 bg-card">
              <CardContent className="p-6 text-center space-y-4">
                <h3 className="text-xl font-display text-primary">{event.title}</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{event.date}</span>
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{event.time}</span>
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">{event.location}</p>
                      <p>{event.address}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
