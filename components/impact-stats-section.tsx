"use client"

import { useEffect, useRef, useState } from "react"

function useCountUp(end: number, duration: number = 2000, startCounting: boolean = false, decimals: number = 0) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!startCounting) return

    let startTime: number | null = null
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(parseFloat((eased * end).toFixed(decimals)))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration, startCounting, decimals])

  return count
}

const stats = [
  {
    value: 96.8,
    suffix: "%",
    decimals: 1,
    label: "Detection Accuracy",
    description: "Across diverse patient demographics",
  },
  {
    value: 50000,
    suffix: "+",
    decimals: 0,
    label: "Patients Screened",
    description: "Successfully analyzed with our system",
  },
  {
    value: 25000,
    suffix: "+",
    decimals: 0,
    label: "Research Cases",
    description: "Clinical validation dataset",
  },
]

function formatNumber(num: number): string {
  if (num >= 1000) {
    return num.toLocaleString("en-US")
  }
  return num.toString()
}

export function ImpactStatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-20 px-4 bg-white" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        {/* Card */}
        <div
          className="rounded-3xl px-8 py-16 md:px-16 md:py-20 border border-slate-200 shadow-sm"
          style={{
            background: "#ffffff",
          }}
        >
          {/* Heading */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 text-balance">
              CancerPredict AI in Impact
            </h2>
            <p className="text-slate-500 text-base md:text-lg">
              Trusted by healthcare professionals worldwide
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {stats.map((stat, index) => (
              <StatItem key={index} stat={stat} isVisible={isVisible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StatItem({
  stat,
  isVisible,
}: {
  stat: (typeof stats)[number]
  isVisible: boolean
}) {
  const count = useCountUp(stat.value, 2200, isVisible, stat.decimals)

  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-2 tracking-tight" style={{ color: "#0e9aa7" }}>
        {formatNumber(count)}
        {stat.suffix}
      </div>
      <div className="text-lg font-semibold text-slate-800 mb-1">{stat.label}</div>
      <p className="text-sm text-slate-500">{stat.description}</p>
    </div>
  )
}
