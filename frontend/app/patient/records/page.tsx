"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ChevronDown, FolderOpen, Library } from "lucide-react"
import { Footer } from "@/components/footer"
import { getCurrentUser } from "@/lib/auth"
import type { MyRecordItem, MyRecordsResponse } from "@/lib/my-records-types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type TypeFilter = "all" | "imaging" | "risk" | "consult"

function categoryLabel(c: MyRecordItem["category"]): string {
  switch (c) {
    case "imaging":
      return "Imaging"
    case "risk":
      return "Risk run"
    case "consult":
      return "AI consult"
    default:
      return c
  }
}

function categoryBadgeClass(c: MyRecordItem["category"]): string {
  switch (c) {
    case "imaging":
      return "border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-100"
    case "risk":
      return "border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
    case "consult":
      return "border-violet-200 bg-violet-50 text-violet-950 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-100"
    default:
      return ""
  }
}

function kindLabel(k: MyRecordItem["kind"]): string {
  switch (k) {
    case "clinical_record":
      return "Activity"
    case "scan_upload":
      return "Scan file"
    case "risk_assessment":
      return "Risk questionnaire"
    default:
      return k
  }
}

export default function PatientMyRecordsPage() {
  const router = useRouter()
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [items, setItems] = useState<MyRecordItem[]>([])
  const [scanArtifactsUnavailable, setScanArtifactsUnavailable] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)

  useEffect(() => {
    const u = getCurrentUser()
    if (!u) {
      router.replace("/signin")
      return
    }
    if (u.role === "healthcare") {
      router.replace("/healthcare")
    }
  }, [router])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    const params = new URLSearchParams()
    if (typeFilter !== "all") params.set("type", typeFilter)
    if (fromDate) params.set("from", fromDate)
    if (toDate) params.set("to", toDate)
    const q = params.toString()
    try {
      const res = await fetch(`/api/patient/my-records${q ? `?${q}` : ""}`, { credentials: "include" })
      const data = (await res.json().catch(() => ({}))) as MyRecordsResponse & { error?: string }
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Could not load records")
        setItems([])
        return
      }
      setItems(Array.isArray(data.items) ? data.items : [])
      setScanArtifactsUnavailable(Boolean(data.meta?.scanArtifactsUnavailable))
    } catch {
      setError("Network error while loading records.")
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [typeFilter, fromDate, toDate])

  useEffect(() => {
    void load()
  }, [load])

  const u = getCurrentUser()
  if (!u || u.role !== "patient") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-teal-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950/90">
      <main className="mx-auto max-w-4xl px-4 pb-24 pt-8 md:px-6 md:pt-10">
        <div className="mb-6">
          <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2 gap-2 text-teal-800 dark:text-teal-300">
            <Link href="/patient">
              <ArrowLeft className="h-4 w-4" />
              Back to workspace
            </Link>
          </Button>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 dark:border-teal-800/60 dark:bg-teal-950/50 dark:text-teal-200">
            <Library className="h-3.5 w-3.5" />
            My records
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-3xl">Document & imaging library</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 md:text-base">
            Past scans, archived images, questionnaire risk runs, and AI consult summaries—filtered by type and date.
          </p>
        </div>

        <Card className="mb-8 border-slate-200/90 dark:border-slate-700 dark:bg-slate-900/70">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Filters</CardTitle>
            <CardDescription>Narrow the timeline; dates use UTC day boundaries.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
            <div className="space-y-2">
              <Label htmlFor="type-filter">Type</Label>
              <select
                id="type-filter"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
                className="flex h-10 w-full min-w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-56"
              >
                <option value="all">All</option>
                <option value="imaging">Imaging & scans</option>
                <option value="risk">Risk runs</option>
                <option value="consult">AI consults</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="from-date">From</Label>
              <input
                id="from-date"
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to-date">To</Label>
              <input
                id="to-date"
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <Button type="button" variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
              Refresh
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setTypeFilter("all")
                setFromDate("")
                setToDate("")
              }}
            >
              Clear dates
            </Button>
          </CardContent>
        </Card>

        {scanArtifactsUnavailable && (
          <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100">
            Archived scan files are temporarily unavailable (Prisma client may need <code className="rounded bg-black/5 px-1 dark:bg-white/10">npx prisma generate</code> and a server restart).
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
          </div>
        ) : items.length === 0 ? (
          <Card className="border-dashed border-slate-300 dark:border-slate-600">
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <FolderOpen className="h-10 w-10 text-slate-400" />
              <p className="text-slate-600 dark:text-slate-300">No records match these filters yet.</p>
              <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
                Run imaging analysis, complete a medical report assessment, or use AI consults—activity will show up here automatically.
              </p>
              <Button asChild variant="outline" className="mt-2">
                <Link href="/scan">Go to imaging analysis</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.compositeId}>
                <Collapsible
                  open={openId === item.compositeId}
                  onOpenChange={(open) => setOpenId(open ? item.compositeId : null)}
                >
                  <Card className="overflow-hidden border-slate-200/90 dark:border-slate-700 dark:bg-slate-900/70">
                    <CardHeader className="pb-2 pt-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="mb-1 flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className={cn("text-xs font-medium", categoryBadgeClass(item.category))}>
                              {categoryLabel(item.category)}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{kindLabel(item.kind)}</span>
                          </div>
                          <CardTitle className="text-base leading-snug md:text-lg">{item.title}</CardTitle>
                          {item.subtitle && <CardDescription className="mt-1 text-sm">{item.subtitle}</CardDescription>}
                          <p className="mt-2 text-xs text-muted-foreground">
                            {new Date(item.createdAt).toLocaleString(undefined, {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </p>
                        </div>
                        <CollapsibleTrigger asChild>
                          <Button variant="outline" size="sm" className="shrink-0 gap-1">
                            Details
                            <ChevronDown className={cn("h-4 w-4 transition-transform", openId === item.compositeId && "rotate-180")} />
                          </Button>
                        </CollapsibleTrigger>
                      </div>
                    </CardHeader>
                    <CollapsibleContent>
                      <CardContent className="border-t border-slate-100 pt-4 dark:border-slate-800">
                        <pre className="max-h-[min(420px,50vh)] overflow-auto rounded-lg bg-slate-950/90 p-4 text-left text-xs leading-relaxed text-slate-100 dark:bg-black/80">
                          {JSON.stringify(item.detail, null, 2)}
                        </pre>
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              </li>
            ))}
          </ul>
        )}
      </main>

      <Footer />
    </div>
  )
}
