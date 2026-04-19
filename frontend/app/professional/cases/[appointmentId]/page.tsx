"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, FolderOpen } from "lucide-react"
import { ProfessionalCaseDetail, type CaseDetailPayload } from "@/components/professional-case-detail"

export default function ProfessionalCasePage() {
  const params = useParams()
  const router = useRouter()
  const appointmentId = params.appointmentId as string
  const [data, setData] = useState<CaseDetailPayload | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const res = await fetch(`/api/professional/cases/${appointmentId}`, { credentials: "include" })
      const json = await res.json().catch(() => ({}))
      if (cancelled) return
      if (!res.ok) {
        setError(typeof json.error === "string" ? json.error : "Could not load case")
        return
      }
      setData(json as CaseDetailPayload)
    })()
    return () => {
      cancelled = true
    }
  }, [appointmentId])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="mx-auto max-w-4xl px-4 py-8 pb-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600 text-white">
              <FolderOpen className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Patient case file</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Full history for this booking — demographics, archived imaging, AI consults, and risk runs.
              </p>
            </div>
          </div>
          <Button type="button" variant="outline" className="border-teal-300" onClick={() => router.push("/professional")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to dashboard
          </Button>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
            {error}{" "}
            <Link href="/professional" className="font-medium underline">
              Return to dashboard
            </Link>
          </div>
        )}

        {!data && !error && (
          <div className="flex justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
          </div>
        )}

        {data && <ProfessionalCaseDetail data={data} />}
      </div>
      <Footer />
    </div>
  )
}
