"use client"

import { useEffect, useState } from "react"

const WEDDING_DATE = new Date("2025-02-14T10:00:00")

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateTimeLeft(): TimeLeft {
  const difference = WEDDING_DATE.getTime() - new Date().getTime()
  
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft())

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const timeUnits = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ]

  return (
    <section className="py-16 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-display text-primary mb-2">
          Menghitung Hari
        </h2>
        <p className="text-muted-foreground mb-8">Menuju hari bahagia kami</p>
        
        <div className="flex justify-center gap-3 md:gap-6">
          {timeUnits.map((unit) => (
            <div
              key={unit.label}
              className="bg-card rounded-lg p-3 md:p-6 shadow-sm min-w-[70px] md:min-w-[100px]"
            >
              <div className="text-2xl md:text-4xl font-display text-primary">
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground mt-1">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
