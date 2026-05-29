"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Copy, Gift } from "lucide-react"

const bankAccounts = [
  {
    bank: "Bank BCA",
    accountNumber: "1234567890",
    accountName: "Andi Pratama",
  },
  {
    bank: "Bank Mandiri",
    accountNumber: "0987654321",
    accountName: "Bella Permata",
  },
]

export function GiftSection() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const copyToClipboard = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
            <Gift className="w-8 h-8 text-primary" />
          </div>
          <p className="text-muted-foreground tracking-widest uppercase text-sm mb-2">
            Hadiah
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
            Wedding Gift
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Kehadiran dan doa restu Anda merupakan hadiah terindah bagi kami. 
            Namun jika Anda ingin memberikan tanda kasih, kami menyediakan amplop digital.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {bankAccounts.map((account, index) => (
            <Card key={account.bank} className="text-center">
              <CardHeader>
                <CardTitle className="font-display text-xl">{account.bank}</CardTitle>
                <CardDescription>a.n. {account.accountName}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center gap-2 bg-secondary p-3 rounded-lg mb-4">
                  <span className="font-mono text-lg tracking-wider">
                    {account.accountNumber}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(account.accountNumber, index)}
                  className="gap-2"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="w-4 h-4" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Salin Nomor
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
