"use client"

import type { ConsultationReport } from "@/lib/scan-consultation"
import { consultationReportSchema } from "@/lib/scan-consultation"
import { ConsultReportView } from "@/components/consult-report-view"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

type ScanProb = { class?: string; label?: string; probability?: number }

export type CaseDetailPayload = {
  appointment: {
    id: string
    bookingId: string
    appointmentId: string
    appointmentDate: string
    appointmentTime: string
    consultationType: string
    baseAmount: number
    taxes: number
    totalAmount: number
    status: string
    createdAt: string
  }
  patient: {
    id: string
    name: string
    email: string
    phone: string | null
    dateOfBirth: string | null
    gender: string | null
    address: string | null
    medicalHistory: string[] | null
    medicalHistoryRaw: string | null
    accountCreatedAt: string
  }
  scanUploads: {
    id: string
    mimeType: string
    originalFileName: string | null
    byteLength: number
    createdAt: string
    url: string
  }[]
  clinicalRecords: {
    id: string
    type: string
    title: string
    summary: unknown
    createdAt: string
  }[]
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v)
}

function ScanClassificationBlock({ summary }: { summary: unknown }) {
  if (!isRecord(summary)) return <pre className="overflow-x-auto text-xs">{JSON.stringify(summary, null, 2)}</pre>
  const probs = Array.isArray(summary.probabilities) ? (summary.probabilities as ScanProb[]) : []
  return (
    <div className="space-y-3 text-sm">
      {typeof summary.class_label === "string" && (
        <p>
          <span className="font-medium text-slate-700 dark:text-slate-300">Class: </span>
          {summary.class_label}
        </p>
      )}
      {typeof summary.category === "string" && (
        <p>
          <span className="font-medium text-slate-700 dark:text-slate-300">Category: </span>
          {summary.category}
        </p>
      )}
      {typeof summary.confidence === "number" && (
        <p>
          <span className="font-medium text-slate-700 dark:text-slate-300">Top confidence: </span>
          {summary.confidence}%
        </p>
      )}
      {typeof summary.artifactId === "string" && (
        <p className="text-xs text-slate-500">Linked upload id: {summary.artifactId}</p>
      )}
      {probs.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th className="p-2">Class</th>
                <th className="p-2">Label</th>
                <th className="p-2">%</th>
              </tr>
            </thead>
            <tbody>
              {probs.map((row, i) => (
                <tr key={i} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="p-2 font-mono">{row.class ?? "—"}</td>
                  <td className="p-2">{row.label ?? "—"}</td>
                  <td className="p-2">{row.probability != null ? `${row.probability}%` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function tryConsultReport(summary: unknown): ConsultationReport | null {
  const parsed = consultationReportSchema.safeParse(summary)
  return parsed.success ? parsed.data : null
}

export function ProfessionalCaseDetail({ data }: { data: CaseDetailPayload }) {
  const { appointment, patient, scanUploads, clinicalRecords } = data

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Appointment</CardTitle>
          <CardDescription>Booking tied to this case file</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase text-slate-500">Patient</p>
            <p className="font-semibold text-slate-900 dark:text-white">{patient.name}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500">When</p>
            <p className="font-medium">
              {appointment.appointmentDate} · {appointment.appointmentTime}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500">Type</p>
            <p>{appointment.consultationType}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500">Status</p>
            <Badge variant="secondary">{appointment.status}</Badge>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500">Booking ID</p>
            <p className="font-mono text-xs">{appointment.bookingId}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500">Appointment ID</p>
            <p className="font-mono text-xs">{appointment.appointmentId}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500">Booked at</p>
            <p>{new Date(appointment.createdAt).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500">Amount</p>
            <p>
              Rs. {appointment.totalAmount.toFixed(2)} <span className="text-slate-500">(incl. tax)</span>
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Patient demographics &amp; contact</CardTitle>
          <CardDescription>Full detail for the patient linked to this appointment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase text-slate-500">Legal name</p>
              <p className="font-medium">{patient.name}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-500">Email</p>
              <p className="font-medium break-all">{patient.email}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-500">Phone</p>
              <p className="font-medium">{patient.phone || "—"}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-500">Date of birth</p>
              <p className="font-medium">{patient.dateOfBirth || "—"}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-500">Gender</p>
              <p className="font-medium">{patient.gender || "—"}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-500">Account created</p>
              <p className="font-medium">{new Date(patient.accountCreatedAt).toLocaleString()}</p>
            </div>
          </div>
          {patient.address && (
            <div>
              <p className="text-xs uppercase text-slate-500">Address</p>
              <p>{patient.address}</p>
            </div>
          )}
          <Separator />
          <div>
            <p className="mb-2 text-xs uppercase text-slate-500">Self-reported medical history</p>
            {patient.medicalHistory && patient.medicalHistory.length > 0 ? (
              <ul className="list-inside list-disc space-y-1">
                {patient.medicalHistory.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-500">None on file{patient.medicalHistoryRaw ? " (unparsed raw stored)" : ""}.</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Uploaded breast imaging</CardTitle>
          <CardDescription>Files the patient archived when running imaging analysis (same-origin auth)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {scanUploads.length === 0 ? (
            <p className="text-sm text-slate-500">
              No scan images were archived for this patient yet. New uploads are stored automatically after each
              classification run.
            </p>
          ) : (
            scanUploads.map((u) => (
              <div key={u.id} className="space-y-2 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {u.originalFileName ?? "upload"} · {(u.byteLength / 1024).toFixed(1)} KB · {u.mimeType}
                  </span>
                  <span>{new Date(u.createdAt).toLocaleString()}</span>
                </div>
                <div className="relative max-h-[480px] overflow-hidden rounded-lg bg-black/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={u.url} alt="Patient uploaded scan" className="mx-auto max-h-[480px] w-auto object-contain" />
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Clinical timeline</CardTitle>
          <CardDescription>Classifier output and AI consultations saved under this patient account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {clinicalRecords.length === 0 ? (
            <p className="text-sm text-slate-500">No clinical records.</p>
          ) : (
            clinicalRecords.map((rec) => (
              <div key={rec.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge>{rec.type.replace(/_/g, " ")}</Badge>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{rec.title}</span>
                  <span className="text-xs text-slate-500">{new Date(rec.createdAt).toLocaleString()}</span>
                </div>

                {rec.type === "scan_result" && <ScanClassificationBlock summary={rec.summary} />}

                {(rec.type === "scan_ai_consult" || rec.type === "medical_report_consult") &&
                  (() => {
                    const rep = tryConsultReport(rec.summary)
                    if (rep) {
                      return (
                        <ConsultReportView
                          report={rep}
                          llmMeta={null}
                          readOnly
                          mode={rec.type === "medical_report_consult" ? "risk" : "imaging"}
                        />
                      )
                    }
                    return (
                      <pre className="mt-2 max-h-96 overflow-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-100">
                        {JSON.stringify(rec.summary, null, 2)}
                      </pre>
                    )
                  })()}
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
