"use client"

import Link from "next/link"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Footer } from "@/components/footer"
import { getCurrentUser } from "@/lib/auth"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileSearch, LayoutDashboard, Library, Scan, Sparkles, Stethoscope, ArrowRight } from "lucide-react"

export default function PatientHomePage() {
  const router = useRouter()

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
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 md:px-6 lg:pt-14">
        <header className="mb-10 md:mb-14">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-800">
            <LayoutDashboard className="h-4 w-4" aria-hidden />
            Your care workspace
          </div>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-4xl">
            Welcome back,{" "}
            <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">{u.name}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
            Continue imaging analysis, upload clinical documents, or follow up with a specialist—everything stays in
            one calm layout.
          </p>
        </header>

        <section id="workspace" className="scroll-mt-20 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Tools</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/scan" className="group block">
              <Card className="h-full border-slate-200/90 bg-white/90 shadow-sm transition duration-300 hover:border-teal-300/80 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-teal-600/50">
                <CardHeader>
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white shadow-md shadow-teal-600/25">
                    <Scan className="h-5 w-5" />
                  </div>
                  <CardTitle className="flex items-center justify-between gap-2 text-lg">
                    Imaging analysis
                    <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Upload mammogram or breast imaging for AI-assisted classification.
                  </CardDescription>
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700">
                      <Sparkles className="h-3 w-3" />
                      Primary workflow
                    </span>
                  </div>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/medical-report-analysis" className="group block">
              <Card className="h-full border-slate-200/90 bg-white/90 shadow-sm transition duration-300 hover:border-teal-300/80 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-teal-600/50">
                <CardHeader>
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 text-white">
                    <FileSearch className="h-5 w-5" />
                  </div>
                  <CardTitle className="flex items-center justify-between gap-2 text-lg">
                    Medical report analysis
                    <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Structured risk assessment from clinical documents and forms.
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/recommendations" className="group block">
              <Card className="h-full border-slate-200/90 bg-white/90 shadow-sm transition duration-300 hover:border-teal-300/80 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-teal-600/50">
                <CardHeader>
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-700 text-white">
                    <Stethoscope className="h-5 w-5" />
                  </div>
                  <CardTitle className="flex items-center justify-between gap-2 text-lg">
                    Find a specialist
                    <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Browse registered providers and book when you are ready.
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/patient/records" className="group block">
              <Card className="h-full border-slate-200/90 bg-white/90 shadow-sm transition duration-300 hover:border-teal-300/80 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-teal-600/50">
                <CardHeader>
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-700 text-white dark:bg-slate-600">
                    <Library className="h-5 w-5" />
                  </div>
                  <CardTitle className="flex items-center justify-between gap-2 text-lg">
                    My records
                    <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Scans, risk runs, and AI consult summaries in one filterable library.
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/60 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">New to the flow?</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Walk through how imaging and reports fit together.</p>
            </div>
            <Button asChild variant="outline" className="shrink-0 border-teal-200 bg-white hover:bg-teal-50">
              <Link href="/how-it-works">How it works</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
