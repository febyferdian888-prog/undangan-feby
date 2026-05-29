"use client"

import { useState } from "react"
import { HeroSection } from "@/components/wedding/hero-section"
import { CoupleSection } from "@/components/wedding/couple-section"
import { EventSection } from "@/components/wedding/event-section"
import { CountdownSection } from "@/components/wedding/countdown-section"
import { LoveStorySection } from "@/components/wedding/love-story-section"
import { GallerySection } from "@/components/wedding/gallery-section"
import { RSVPSection } from "@/components/wedding/rsvp-section"
import { GiftSection } from "@/components/wedding/gift-section"
import { LocationSection } from "@/components/wedding/location-section"
import { FooterSection } from "@/components/wedding/footer-section"
import { MusicPlayer } from "@/components/wedding/music-player"
import { OpeningModal } from "@/components/wedding/opening-modal"

export default function WeddingInvitation() {
  const [isModalOpen, setIsModalOpen] = useState(true)

  return (
    <main className="min-h-screen bg-background">
      <OpeningModal 
        isOpen={isModalOpen} 
        onOpen={() => setIsModalOpen(false)}
        guestName="Bapak/Ibu/Saudara/i"
      />
      
      {!isModalOpen && (
        <>
          <HeroSection />
          <CoupleSection />
          <CountdownSection />
          <EventSection />
          <LoveStorySection />
          <GallerySection />
          <LocationSection />
          <RSVPSection />
          <GiftSection />
          <FooterSection />
          <MusicPlayer />
        </>
      )}
    </main>
  )
}
