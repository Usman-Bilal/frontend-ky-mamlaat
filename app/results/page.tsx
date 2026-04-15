"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ResultsPanel } from "@/components/results-panel"
import { Navigation } from "@/components/navigation"
import { ArrowLeft } from "lucide-react"

export default function ResultsPage() {
  const router = useRouter()
  const [results, setResults] = useState<any>(null)

  useEffect(() => {
    const storedResults = sessionStorage.getItem("predictionResults")
    if (!storedResults) {
      router.push("/dashboard")
      return
    }
    setResults(JSON.parse(storedResults))
  }, [router])

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
          <p className="text-slate-600 dark:text-slate-400 font-medium">Loading your results...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Navigation />
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-12 pb-24">
        <div className="mb-6 md:mb-8">
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group text-sm md:text-base"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">New Assessment</span>
          </button>
        </div>

        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Your Risk Assessment Results
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg px-4">
            Multi-agent AI analysis complete. Review your personalized risk profile below.
          </p>
        </div>

        <ResultsPanel results={results} />
      </div>
    </div>
  )
}
