"use client"

import { useState, useEffect } from "react"
import { Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"
import { PredictionForm } from "@/components/prediction-form"
import { Footer } from "@/components/footer"
import { getCurrentUser } from "@/lib/auth"
import { RISK_CONSULT_DONE_STORAGE_KEY } from "@/lib/medical-report-consult"
import { LoadingAnimation } from "@/components/loading-animation"

export default function MedicalReportAnalysisPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/signin")
      return
    }
    if (currentUser.role === "healthcare") {
      router.replace("/healthcare")
      return
    }
    setUser(currentUser)
  }, [router])

  const handlePrediction = async (data: any) => {
    setLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      })

      if (response.ok) {
        const result = await response.json()
        sessionStorage.removeItem(RISK_CONSULT_DONE_STORAGE_KEY)
        sessionStorage.setItem("predictionResults", JSON.stringify(result))
        router.push("/results")
      }
    } catch (error) {
      console.error("Prediction error:", error)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="max-w-5xl mx-auto px-4 py-12 pb-24">
        <div className="text-center mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm text-teal-700 dark:text-teal-300">
            <Sparkles className="h-4 w-4" />
            AI-powered risk analysis
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
            Breast Cancer Risk Assessment
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Complete the form below to get your personalized risk analysis powered by quantum-inspired AI
          </p>
        </div>
        <PredictionForm onPredict={handlePrediction} loading={loading} />
      </div>

      {loading && <LoadingAnimation />}
      <Footer />
    </div>
  )
}
