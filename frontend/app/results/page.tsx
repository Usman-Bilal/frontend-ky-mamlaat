"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { ResultsPanel } from "@/components/results-panel"
import { MedicalReportRiskConsult } from "@/components/medical-report-risk-consult"
import { SpecialistBookingCta } from "@/components/specialist-booking-cta"
import { Footer } from "@/components/footer"
import { ArrowLeft, Sparkles } from "lucide-react"
import type { MedicalReportConsultRequest } from "@/lib/medical-report-consult"
import { RISK_CONSULT_DONE_STORAGE_KEY } from "@/lib/medical-report-consult"
import { getCurrentUser } from "@/lib/auth"
import { postClinicalRecord } from "@/lib/clinical-records-client"
import type { ConsultationReport } from "@/lib/scan-consultation"

type ResultsShape = {
  riskLevel: "low" | "medium" | "high"
  riskPercentage: number
  cancerType: string
  agentAnalysis: {
    dataAnalysis: string
    prediction: string
    recommendation: string
  }
}

export default function ResultsPage() {
  const router = useRouter()
  const [results, setResults] = useState<ResultsShape | null>(null)
  const [consultReset, setConsultReset] = useState(0)
  const [specialistUnlocked, setSpecialistUnlocked] = useState(false)

  useEffect(() => {
    const u = getCurrentUser()
    if (u?.role === "healthcare") {
      router.replace("/healthcare")
      return
    }
    const storedResults = sessionStorage.getItem("predictionResults")
    if (!storedResults) {
      router.push("/medical-report-analysis")
      return
    }
    try {
      const parsed = JSON.parse(storedResults) as ResultsShape
      setResults(parsed)
      setSpecialistUnlocked(sessionStorage.getItem(RISK_CONSULT_DONE_STORAGE_KEY) === "1")
      setConsultReset((k) => k + 1)
    } catch {
      router.push("/medical-report-analysis")
    }
  }, [router])

  const consultPayload = useMemo((): MedicalReportConsultRequest | null => {
    if (!results) return null
    return {
      riskLevel: results.riskLevel,
      riskPercentage: results.riskPercentage,
      cancerType: results.cancerType,
      agentAnalysis: results.agentAnalysis,
    }
  }, [results])

  const onRiskConsultSuccess = (report: ConsultationReport) => {
    sessionStorage.setItem(RISK_CONSULT_DONE_STORAGE_KEY, "1")
    setSpecialistUnlocked(true)
    void postClinicalRecord({
      type: "medical_report_consult",
      title: "Medical report AI consultation",
      summary: report,
    })
  }

  if (!results || !consultPayload) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-teal-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="h-16 w-16 animate-spin rounded-full border-b-4 border-t-4 border-teal-600"></div>
          <p className="font-medium text-slate-600 dark:text-slate-400">Loading your results...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-6 pb-24 md:px-6 md:py-12">
        <div className="mb-6 flex items-center justify-between md:mb-8">
          <button
            type="button"
            onClick={() => router.push("/medical-report-analysis")}
            className="group flex items-center gap-2 text-sm font-medium text-teal-700 transition-colors hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 md:text-base"
          >
            <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
            New assessment
          </button>
        </div>

        <div className="mb-6 text-center md:mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm text-teal-700 dark:text-teal-300">
            <Sparkles className="h-4 w-4" />
            Step 1 · Assessment complete
          </div>
          <h1 className="mb-3 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-3xl font-bold text-transparent md:mb-4 md:text-4xl">
            Your Risk Assessment Results
          </h1>
          <p className="mx-auto max-w-2xl px-4 text-base text-gray-600 dark:text-gray-400 md:text-lg">
            Review the multi-agent summary below, then run an AI consultation before booking a specialist.
          </p>
        </div>

        <ResultsPanel results={results} />

        <MedicalReportRiskConsult
          payload={consultPayload}
          resetSignal={consultReset}
          onConsultSuccess={onRiskConsultSuccess}
        />

        {specialistUnlocked && <SpecialistBookingCta className="mt-8" />}
      </div>
      <Footer />
    </div>
  )
}
