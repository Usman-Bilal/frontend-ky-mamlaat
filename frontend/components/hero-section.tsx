"use client"
import Link from "next/link"
import { ArrowRight, Shield, Brain } from "lucide-react"

export function HeroSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary to-secondary/30">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex justify-center gap-2 mb-6">
          <Shield className="text-accent" size={32} />
          <Brain className="text-accent" size={32} />
        </div>

        <h1 className="text-5xl font-bold text-primary-foreground mb-6">Advanced Breast Cancer Risk Prediction</h1>

        <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Powered by quantum-inspired AI agents with multi-stage analysis, medical file integration, and intelligent
          guidance
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/#workspace"
            className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
          >
            Get Started <ArrowRight size={20} />
          </Link>
          <Link
            href="#features"
            className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}
