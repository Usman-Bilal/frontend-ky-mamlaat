"use client"

import { useEffect, useState } from "react"
import { Brain, Activity, LineChart, Dna } from "lucide-react"

export function LoadingAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      icon: Brain,
      title: "Initializing AI Agents",
      description: "Preparing quantum-inspired neural networks",
    },
    {
      icon: Activity,
      title: "Analyzing Risk Factors",
      description: "Processing patient data and medical history",
    },
    {
      icon: LineChart,
      title: "Computing Predictions",
      description: "Running multi-agent risk assessment models",
    },
    {
      icon: Dna,
      title: "Generating Report",
      description: "Compiling comprehensive analysis results",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length)
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full">
        {/* Animated DNA Helix */}
        <div className="flex justify-center mb-8">
          <div className="relative w-24 h-24">
            {/* Outer spinning circle */}
            <div
              className="absolute inset-0 border-4 border-blue-500/20 rounded-full animate-spin"
              style={{ animationDuration: "3s" }}
            />

            {/* Middle spinning circle */}
            <div
              className="absolute inset-2 border-4 border-purple-500/30 rounded-full animate-spin"
              style={{ animationDuration: "2s", animationDirection: "reverse" }}
            />

            {/* Inner pulsing circle */}
            <div className="absolute inset-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full animate-pulse flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>

            {/* Orbiting particles */}
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: "4s" }}>
              <div className="absolute top-0 left-1/2 w-2 h-2 bg-blue-500 rounded-full -translate-x-1/2" />
            </div>
            <div
              className="absolute inset-0 animate-spin"
              style={{ animationDuration: "3s", animationDirection: "reverse" }}
            >
              <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-purple-500 rounded-full -translate-x-1/2" />
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            const StepIcon = step.icon
            const isActive = index === currentStep
            const isPassed = index < currentStep

            return (
              <div
                key={index}
                className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-500 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 scale-105"
                    : isPassed
                      ? "opacity-50"
                      : "opacity-30"
                }`}
              >
                <div
                  className={`mt-0.5 rounded-full p-2 transition-all duration-500 ${
                    isActive
                      ? "bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg shadow-blue-500/50"
                      : isPassed
                        ? "bg-green-500"
                        : "bg-muted"
                  }`}
                >
                  <StepIcon className={`w-4 h-4 ${isActive || isPassed ? "text-white" : "text-muted-foreground"}`} />
                </div>
                <div className="flex-1">
                  <div className={`font-semibold text-sm ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                    {step.title}
                  </div>
                  <div className={`text-xs ${isActive ? "text-muted-foreground" : "text-muted-foreground/60"}`}>
                    {step.description}
                  </div>
                </div>
                {isActive && (
                  <div className="flex space-x-1 mt-1">
                    <span
                      className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
          <p className="text-center text-xs text-muted-foreground mt-2">Processing your assessment...</p>
        </div>
      </div>
    </div>
  )
}
