"use client"

import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@/components/ui/button"
import type { ConsultationReport } from "@/lib/scan-consultation"
import { ConsultReportView, type ConsultLlmMeta } from "@/components/consult-report-view"
import { AlertTriangle, Brain, MessageCircle } from "lucide-react"

export type { ConsultLlmMeta } from "@/components/consult-report-view"

export type ScanResultForConsult = {
  class_label: string
  category: string
  confidence: number
  /** When false, the consult API rejects the request. */
  imaging_validated: boolean
  probabilities: { class: string; label: string; probability: number }[]
  mock_mode?: boolean
}

const LOADING_LINES = [
  "Synthesizing your classification summary…",
  "Drafting plain-language guidance…",
  "Balancing clinical accuracy and calm tone…",
  "Almost ready…",
]

type Props = {
  result: ScanResultForConsult
  resetSignal: number
  onConsultSuccess?: (report: ConsultationReport) => void
}

export function ScanAiConsult({ result, resetSignal, onConsultSuccess }: Props) {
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
      const res = await fetch("/api/scan/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          class_label: result.class_label,
          category: result.category,
          confidence: result.confidence,
          imaging_validated: result.imaging_validated,
          probabilities: result.probabilities,
          mock_mode: result.mock_mode,
        }),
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
  }, [result, onConsultSuccess])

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
            <div
              className="scan-consult-glow-ring absolute inset-0 rounded-full border-2 border-teal-400/50"
              style={{ animationDelay: "0ms" }}
            />
            <div
              className="scan-consult-glow-ring absolute inset-3 rounded-full border border-cyan-300/40"
              style={{ animationDelay: "400ms" }}
            />
            <div
              className="scan-consult-glow-ring absolute inset-6 rounded-full border border-teal-200/30"
              style={{ animationDelay: "800ms" }}
            />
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

      <div className="mt-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="text-lg font-semibold text-gray-900">Step 2 · AI-guided consultation</h4>
            <p className="text-sm text-gray-600">
              Coursework demo: confident specialist-style read of your classifier output (not for real patient use).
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
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-medium">Could not generate consultation</p>
              <p className="mt-1 text-amber-800">{error}</p>
            </div>
          </div>
        )}

        {report && (
          <ConsultReportView
            mode="imaging"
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
