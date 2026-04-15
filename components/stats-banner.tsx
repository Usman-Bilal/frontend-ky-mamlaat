"use client"

import { ShieldCheck, Users, Clock } from "lucide-react"

export function StatsBanner() {
  const stats = [
    {
      icon: ShieldCheck,
      number: "99%",
      label: "Detection Accuracy",
    },
    {
      icon: Users,
      number: "10K+",
      label: "Patients Helped",
    },
    {
      icon: Clock,
      number: "24/7",
      label: "AI Support",
    },
  ]

  return (
    <section className="relative w-full bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
      {/* Subtle glow accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-32 bg-[#0097a9] rounded-full blur-[100px] opacity-15" />
        <div className="absolute bottom-0 right-1/4 w-64 h-32 bg-blue-500 rounded-full blur-[100px] opacity-10" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="mb-4 p-3 rounded-full border border-[#0097a9]/30 bg-[#0097a9]/10 group-hover:bg-[#0097a9]/20 transition-colors duration-300">
                  <Icon className="w-6 h-6" style={{ color: "#0097a9" }} />
                </div>
                <div
                  className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-1"
                  style={{ color: "#0097a9" }}
                >
                  {stat.number}
                </div>
                <div className="text-sm lg:text-base text-slate-300 font-medium tracking-wide uppercase">
                  {stat.label}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
