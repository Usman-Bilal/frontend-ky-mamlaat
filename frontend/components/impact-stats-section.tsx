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
    <section className="bg-white px-4 py-20 dark:bg-slate-950" ref={sectionRef}>
      <div className="mx-auto max-w-6xl">
        {/* Card */}
        <div className="rounded-3xl border border-slate-200 bg-white px-8 py-16 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 md:px-16 md:py-20">
          {/* Heading */}
          <div className="mb-14 text-center">
            <h2 className="mb-3 text-balance text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
              CancerPredict AI in Impact
            </h2>
            <p className="text-base text-slate-500 dark:text-slate-400 md:text-lg">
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
      <div className="mb-2 text-4xl font-extrabold tracking-tight text-[#0e9aa7] dark:text-teal-400 md:text-5xl lg:text-6xl">
        {formatNumber(count)}
        {stat.suffix}
      </div>
      <div className="mb-1 text-lg font-semibold text-slate-800 dark:text-slate-200">{stat.label}</div>
      <p className="text-sm text-slate-500 dark:text-slate-400">{stat.description}</p>
    </div>
  )
}
