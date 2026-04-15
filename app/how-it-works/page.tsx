"use client"

import { Navigation } from "@/components/navigation"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { Footer } from "@/components/footer"

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HowItWorksSection />
      <Footer />
    </div>
  )
}
