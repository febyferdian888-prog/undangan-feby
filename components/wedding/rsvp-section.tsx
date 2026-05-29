"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Check, Send } from "lucide-react"

export function RSVPSection() {
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
              <Check className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-3xl text-foreground mb-4">
              Terima Kasih
            </h2>
            <p className="text-muted-foreground">
              Konfirmasi kehadiran Anda telah kami terima. Kami sangat menantikan 
              kehadiran Anda di hari bahagia kami.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-muted-foreground tracking-widest uppercase text-sm mb-2">
            Konfirmasi
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
            RSVP
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Mohon konfirmasi kehadiran Anda sebelum tanggal 1 Agustus 2025
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Lengkap</Label>
            <Input 
              id="name" 
              placeholder="Masukkan nama lengkap" 
              required 
              className="bg-card"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Nomor WhatsApp</Label>
            <Input 
              id="phone" 
              type="tel"
              placeholder="08xxxxxxxxxx" 
              className="bg-card"
            />
          </div>

          <div className="space-y-3">
            <Label>Konfirmasi Kehadiran</Label>
            <RadioGroup defaultValue="attending" className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="attending" id="attending" />
                <Label htmlFor="attending" className="font-normal cursor-pointer">
                  Akan Hadir
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="not-attending" id="not-attending" />
                <Label htmlFor="not-attending" className="font-normal cursor-pointer">
                  Tidak Hadir
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="guests">Jumlah Tamu</Label>
            <Input 
              id="guests" 
              type="number" 
              min="1" 
              max="5"
              defaultValue="1"
              className="bg-card w-24"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Ucapan & Doa</Label>
            <Textarea 
              id="message" 
              placeholder="Tulis ucapan dan doa untuk kedua mempelai..."
              className="bg-card min-h-[120px]"
            />
          </div>

          <Button type="submit" className="w-full gap-2" disabled={isLoading}>
            {isLoading ? (
              "Mengirim..."
            ) : (
              <>
                <Send className="w-4 h-4" />
                Kirim Konfirmasi
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  )
}
