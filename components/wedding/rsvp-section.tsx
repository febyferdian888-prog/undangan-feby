"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"

export function RSVPSection() {
  const [submitted, setSubmitted] = useState(false)
  const [attendance, setAttendance] = useState<string>("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-md mx-auto text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-display text-primary mb-2">Terima Kasih!</h2>
          <p className="text-muted-foreground">
            Konfirmasi kehadiran Anda telah kami terima.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-4 bg-secondary/30">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-display text-primary mb-2">
            Konfirmasi Kehadiran
          </h2>
          <p className="text-muted-foreground">
            Mohon konfirmasi kehadiran Anda
          </p>
        </div>

        <Card className="border-primary/10">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input
                  id="name"
                  placeholder="Masukkan nama Anda"
                  required
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label>Konfirmasi Kehadiran</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttendance("hadir")}
                    className={`p-3 rounded-lg border text-sm transition-colors ${
                      attendance === "hadir"
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background border-input hover:border-primary/50"
                    }`}
                  >
                    Hadir
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendance("tidak")}
                    className={`p-3 rounded-lg border text-sm transition-colors ${
                      attendance === "tidak"
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background border-input hover:border-primary/50"
                    }`}
                  >
                    Tidak Hadir
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="guests">Jumlah Tamu</Label>
                <Input
                  id="guests"
                  type="number"
                  min="1"
                  max="5"
                  defaultValue="1"
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="wishes">Ucapan & Doa</Label>
                <textarea
                  id="wishes"
                  placeholder="Tuliskan ucapan dan doa Anda..."
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <Button type="submit" className="w-full">
                Kirim Konfirmasi
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
