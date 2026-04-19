"use client"

import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@/components/ui/button"
import type { ConsultationReport } from "@/lib/scan-consultation"
import type { MedicalReportConsultRequest } from "@/lib/medical-report-consult"
import { ConsultReportView, type ConsultLlmMeta } from "@/components/consult-report-view"
import { AlertTriangle, Brain, MessageCircle } from "lucide-react"

const LOADING_LINES = [
  "Reviewing your risk assessment summary…",
  "Drafting educational guidance…",
  "Almost ready…",
]

type Props = {
  payload: MedicalReportConsultRequest
  resetSignal: number
  onConsultSuccess?: (report: ConsultationReport) => void
}

export function MedicalReportRiskConsult({ payload, resetSignal, onConsultSuccess }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [report, setReport] = useState<ConsultationReport | null>(null)
  const [llmMeta, setLlmMeta] = useState<ConsultLlmMeta | null>(null)
  const [lineIndex, setLineIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setReport(null)
    setLlmMeta(null)
    setError(null)
    setLoading(false)
  }, [resetSignal])

  useEffect(() => {
    if (!loading) return
    const id = window.setInterval(() => {
      setLineIndex((i) => (i + 1) % LOADING_LINES.length)
    }, 2200)
    return () => window.clearInterval(id)
  }, [loading])

  const runConsult = useCallback(async () => {
    setError(null)
    setReport(null)
    setLlmMeta(null)
    setLoading(true)
    setLineIndex(0)
    try {
      const res = await fetch("/api/medical-report/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Consultation failed.")
        return
      }
      if (data.report) {
        setReport(data.report as ConsultationReport)
        if (
          data.meta &&
          typeof data.meta.provider === "string" &&
          typeof data.meta.model === "string" &&
          (data.meta.provider === "gemini" || data.meta.provider === "groq")
        ) {
          setLlmMeta({ provider: data.meta.provider, model: data.meta.model })
        } else {
          setLlmMeta(null)
        }
        onConsultSuccess?.(data.report as ConsultationReport)
      } else {
        setError("Unexpected response from server.")
      }
    } catch {
      setError("Network error. Try again.")
    } finally {
      setLoading(false)
    }
  }, [payload, onConsultSuccess])

  const overlay =
    loading &&
    mounted &&
    createPortal(
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/75 p-4 backdrop-blur-md animate-in fade-in duration-300"
        role="alertdialog"
        aria-busy="true"
        aria-live="polite"
        aria-label="Generating AI consultation"
      >
        <div className="relative flex max-w-md flex-col items-center text-center">
          <div className="scan-consult-orbit-slow relative mb-10 flex h-36 w-36 items-center justify-center">
            <div className="scan-consult-glow-ring absolute inset-0 rounded-full border-2 border-teal-400/50" />
            <div className="scan-consult-glow-ring absolute inset-3 rounded-full border border-cyan-300/40" />
            <div className="scan-consult-glow-ring absolute inset-6 rounded-full border border-teal-200/30" />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 shadow-xl shadow-teal-500/40">
              <Brain className="h-10 w-10 text-white" />
            </div>
          </div>
          <p className="scan-consult-shimmer-text text-lg font-semibold tracking-tight">Consult with AI</p>
          <p className="mt-4 min-h-[3rem] text-sm text-white/85 transition-all duration-500">
            {LOADING_LINES[lineIndex]}
          </p>
          <p className="mt-6 text-xs text-white/50">Usually a few seconds — Gemini or Groq</p>
        </div>
      </div>,
      document.body,
    )

  return (
    <>
      {overlay}
      <div className="mt-10 space-y-4 border-t border-border pt-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Step 2 · AI-guided consultation</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              A coursework-style read of your risk assessment output—not for real clinical decisions.
            </p>
          </div>
          <Button
            type="button"
            size="lg"
            disabled={loading}
            onClick={runConsult}
            className="gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md hover:from-teal-500 hover:to-cyan-500"
          >
            <MessageCircle className="h-5 w-5" />
            Consult with AI
          </Button>
        </div>

        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-medium">Could not generate consultation</p>
              <p className="mt-1 text-amber-800 dark:text-amber-200">{error}</p>
            </div>
          </div>
        )}

        {report && (
          <ConsultReportView
            mode="risk"
            report={report}
            llmMeta={llmMeta}
            onDismiss={() => {
              setReport(null)
              setLlmMeta(null)
            }}
          />
        )}
      </div>
    </>
  )
}
