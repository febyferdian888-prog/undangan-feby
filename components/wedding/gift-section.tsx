"use client"

import { useState } from "react"
import { Gift, Copy, Check } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function GiftSection() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const bankAccounts = [
    {
      bank: "Bank BCA",
      accountNumber: "1234567890",
      accountName: "Feby",
    },
    {
      bank: "Bank Mandiri",
      accountNumber: "0987654321",
      accountName: "Ferdian",
    },
  ]

  const handleCopy = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-2xl md:text-3xl font-display text-primary mb-2">
            Kirim Hadiah
          </h2>
          <p className="text-muted-foreground text-sm">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun,
            jika Anda ingin memberikan tanda kasih, kami menyediakan informasi
            berikut.
          </p>
        </div>

        <div className="space-y-4">
          {bankAccounts.map((account, index) => (
            <Card key={index} className="border-primary/10">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{account.bank}</p>
                    <p className="text-lg font-mono text-primary">
                      {account.accountNumber}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      a.n. {account.accountName}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleCopy(account.accountNumber, index)}
                    className="shrink-0"
                  >
                    {copiedIndex === index ? (
                      <Check className="w-4 h-4 text-primary" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
