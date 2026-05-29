import { CalendarDays, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EventSection() {
  const addToCalendar = () => {
    const event = {
      title: "Pernikahan Andi & Bella",
      start: "20250815T090000",
      end: "20250815T150000",
      location: "Grand Ballroom Hotel Mulia, Jakarta",
      description: "Undangan pernikahan Andi & Bella"
    }
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${event.start}/${event.end}&location=${encodeURIComponent(event.location)}&details=${encodeURIComponent(event.description)}`
    
    window.open(googleCalendarUrl, "_blank")
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-muted-foreground tracking-widest uppercase text-sm mb-2">
            Waktu & Tempat
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground">
            Rangkaian Acara
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-card p-8 rounded-lg shadow-md border border-border text-center">
            <h3 className="font-display text-2xl text-foreground mb-6">
              Akad Nikah
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <CalendarDays className="w-5 h-5 text-primary" />
                <span>Jumat, 15 Agustus 2025</span>
              </div>
              
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <Clock className="w-5 h-5 text-primary" />
                <span>09:00 - 10:00 WIB</span>
              </div>
              
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Masjid Al-Ikhlas, Jakarta</span>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-lg shadow-md border border-border text-center">
            <h3 className="font-display text-2xl text-foreground mb-6">
              Resepsi
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <CalendarDays className="w-5 h-5 text-primary" />
                <span>Jumat, 15 Agustus 2025</span>
              </div>
              
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <Clock className="w-5 h-5 text-primary" />
                <span>11:00 - 15:00 WIB</span>
              </div>
              
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Grand Ballroom Hotel Mulia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Button onClick={addToCalendar} variant="outline" className="gap-2">
            <CalendarDays className="w-4 h-4" />
            Simpan ke Kalender
          </Button>
        </div>
      </div>
    </section>
  )
}
