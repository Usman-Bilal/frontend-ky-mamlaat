"use client"

import type { ComponentType } from "react"
import {
  AlertTriangle,
  Apple,
  Brain,
  ChevronRight,
  HeartPulse,
  ListChecks,
  MessageCircle,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react"
import type { ConsultationReport } from "@/lib/scan-consultation"
import { cn } from "@/lib/utils"

export type ConsultLlmMeta = {
  provider: "gemini" | "groq"
  model: string
}

export type ConsultReportMode = "imaging" | "risk"

export function ConsultReportView({
  report,
  llmMeta,
  onDismiss,
  mode = "imaging",
  readOnly = false,
}: {
  report: ConsultationReport
  llmMeta: ConsultLlmMeta | null
  onDismiss?: () => void
  mode?: ConsultReportMode
  /** Hide close control (e.g. provider case file view). */
  readOnly?: boolean
}) {
  const impressionTitle =
    mode === "risk" ? "What the risk assessment found" : "Clinical impression (classifier)"

  return (
    <div className="overflow-hidden rounded-2xl border border-teal-200/80 bg-white shadow-lg ring-1 ring-teal-100 animate-in fade-in slide-in-from-bottom-3 duration-500">
      <div className="flex items-start justify-between gap-4 border-b border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50 px-6 py-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-teal-600 p-2 text-white">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">AI consultation</p>
            <h3 className="text-xl font-bold text-gray-900">{report.headline}</h3>
            {llmMeta && (
              <p className="mt-2 text-xs text-gray-600">
                <span className="font-medium text-gray-800">Generated with</span>{" "}
                <span className="rounded-md bg-white/90 px-2 py-0.5 font-mono text-[11px] text-teal-900 ring-1 ring-teal-200">
                  {llmMeta.provider === "gemini" ? "Google Gemini" : "Groq"} · {llmMeta.model}
                </span>
              </p>
            )}
          </div>
        </div>
        {!readOnly && (
          <button
            type="button"
            onClick={onDismiss ?? (() => {})}
            className="rounded-full p-2 text-gray-500 transition-colors hover:bg-white/80 hover:text-gray-800"
            aria-label="Close report"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="max-h-[min(70vh,640px)] space-y-6 overflow-y-auto p-6">
        <ReportSection icon={Sparkles} title="Summary" tone="teal">
          <p className="whitespace-pre-wrap text-gray-700">{report.executiveSummary}</p>
        </ReportSection>

        <ReportSection icon={Brain} title={impressionTitle} tone="slate">
          <p className="whitespace-pre-wrap text-gray-700">{report.whatTheModelFound}</p>
        </ReportSection>

        <ReportSection icon={HeartPulse} title="Cancer risk & context" tone="rose">
          <p className="whitespace-pre-wrap text-gray-700">{report.cancerAndRiskContext}</p>
        </ReportSection>

        <ReportSection icon={AlertTriangle} title="How concerning is this?" tone="amber">
          <p className="whitespace-pre-wrap text-gray-700">{report.howConcerning}</p>
        </ReportSection>

        <ReportSection icon={ListChecks} title="Recommended next steps" tone="teal">
          <ul className="space-y-2">
            {report.recommendedNextSteps.map((step, i) => (
              <li key={i} className="flex gap-2 text-gray-700">
                <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </ReportSection>

        <ReportSection icon={Apple} title="Diet & lifestyle (general)" tone="green">
          <p className="whitespace-pre-wrap text-gray-700">{report.dietLifestyleGeneral}</p>
        </ReportSection>

        <ReportSection icon={MessageCircle} title="Emotional support" tone="slate">
          <p className="whitespace-pre-wrap text-gray-700">{report.emotionalSupport}</p>
        </ReportSection>

        <ReportSection icon={HeartPulse} title="When to seek urgent care" tone="rose">
          <p className="whitespace-pre-wrap text-gray-700">{report.whenToSeekUrgentCare}</p>
        </ReportSection>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
          <p className="font-semibold text-gray-800">Limitations</p>
          <p className="mt-2 whitespace-pre-wrap">{report.limitations}</p>
        </div>
      </div>
    </div>
  )
}

function ReportSection({
  icon: Icon,
  title,
  children,
  tone,
}: {
  icon: ComponentType<{ className?: string }>
  title: string
  children: React.ReactNode
  tone: "teal" | "slate" | "rose" | "amber" | "green"
}) {
  const ring = {
    teal: "border-teal-100 bg-teal-50/50",
    slate: "border-slate-100 bg-slate-50/50",
    rose: "border-rose-100 bg-rose-50/40",
    amber: "border-amber-100 bg-amber-50/50",
    green: "border-emerald-100 bg-emerald-50/40",
  }[tone]
  const iconBg = {
    teal: "bg-teal-600 text-white",
    slate: "bg-slate-600 text-white",
    rose: "bg-rose-600 text-white",
    amber: "bg-amber-600 text-white",
    green: "bg-emerald-600 text-white",
  }[tone]

  return (
    <section className={cn("rounded-xl border p-4", ring)}>
      <div className="mb-3 flex items-center gap-2">
        <div className={cn("rounded-md p-1.5", iconBg)}>
          <Icon className="h-4 w-4" />
        </div>
        <h4 className="font-semibold text-gray-900">{title}</h4>
      </div>
      <div className="text-sm leading-relaxed">{children}</div>
    </section>
  )
}
