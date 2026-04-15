"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, Activity, Brain, TrendingUp, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ModernHeroSection() {
  const features = [
    "Over 1 million assessments completed",
    "99% detection accuracy rate",
    "Personalized risk analysis",
  ]

  const services = [
    {
      title: "Risk Assessment",
      description: "Comprehensive AI-powered breast cancer risk evaluation",
      icon: Activity,
      color: "from-[#0097a9] to-[#007a8a]",
    },
    {
      title: "Symptom Checker",
      description: "AI-assisted symptom analysis and guidance",
      icon: Brain,
      color: "from-orange-400 to-red-500",
    },
    {
      title: "AI Mammogram Analysis",
      description: "Advanced medical imaging interpretation",
      icon: TrendingUp,
      color: "from-[#007a8a] to-[#005a6a]",
    },
    {
      title: "Prevention Plan",
      description: "Personalized health and wellness guidance",
      icon: Heart,
      color: "from-[#00b4cc] to-[#0097a9]",
    },
  ]

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500 rounded-full blur-3xl opacity-10"></div>
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-5"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-12 lg:py-0">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
              Take Control of{" "}
              <span style={{ color: "#0097a9" }}>Breast Health</span> with AI
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed text-pretty">
              Early detection, personalized risk analysis, and smart medical guidance.
            </p>

            {/* Feature Bullets */}
            <div className="space-y-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: "#0097a9" }} />
                  <span className="text-base sm:text-lg text-slate-200 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/prediction">
                <Button
                  size="lg"
                  className="w-full sm:w-auto text-white rounded-full font-semibold text-base sm:text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
                  style={{ backgroundColor: "#0097a9" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#007a8a")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0097a9")}
                >
                  Start Assessment <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/how-it-works">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 text-white rounded-full font-semibold text-base sm:text-lg px-8 py-6"
                  style={{ borderColor: "#0097a9" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(0, 151, 169, 0.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Content - Service Grid (2x2) */}
          <div className="grid grid-cols-2 gap-5 lg:gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${service.color} rounded-3xl p-6 lg:p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group`}
                >
                  <div className="flex flex-col h-full">
                    <Icon className="w-12 h-12 mb-4 opacity-90 group-hover:opacity-100 transition-opacity" />
                    <h3 className="text-xl lg:text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="text-sm lg:text-base text-white/90 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>


      </div>
    </section>
  )
}
