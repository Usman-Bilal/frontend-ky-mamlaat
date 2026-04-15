"use client"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 px-4 bg-primary">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-primary-foreground mb-6">Ready to Get Started?</h2>
        <p className="text-xl text-primary-foreground/90 mb-8">
          Access the advanced prediction dashboard and start your risk assessment today
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition text-lg"
        >
          Access Dashboard <ArrowRight size={24} />
        </Link>
      </div>
    </section>
  )
}
