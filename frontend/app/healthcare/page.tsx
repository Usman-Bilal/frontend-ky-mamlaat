"use client"

import Link from "next/link"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Footer } from "@/components/footer"
import { getCurrentUser } from "@/lib/auth"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Calendar, LayoutDashboard, Sparkles, Stethoscope } from "lucide-react"

export default function HealthcareHomePage() {
  const router = useRouter()

  useEffect(() => {
    const u = getCurrentUser()
    if (!u) {
      router.replace("/signin")
      return
    }
    if (u.role === "patient") {
      router.replace("/patient")
    }
  }, [router])

  const u = getCurrentUser()
  if (!u || u.role !== "healthcare") {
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
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-800 dark:border-teal-800/60 dark:bg-teal-950/50 dark:text-teal-200">
            <LayoutDashboard className="h-4 w-4" aria-hidden />
            Provider workspace
          </div>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-4xl">
            Welcome,{" "}
            <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">{u.name}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
            Your lightweight home in the app. Open the full dashboard for profile and booked appointments, or jump into
            a case from the appointments table.
          </p>
        </header>

        <section id="workspace" className="scroll-mt-20 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Where to next</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/professional" className="group block sm:col-span-2 lg:col-span-1">
              <Card className="h-full border-slate-200/90 bg-white/90 shadow-sm transition duration-300 hover:border-teal-300/80 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-teal-600/50 lg:max-w-xl">
                <CardHeader>
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white shadow-md shadow-teal-600/25">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <CardTitle className="flex items-center justify-between gap-2 text-lg">
                    Provider dashboard
                    <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Public profile, accepting bookings, and the appointments table with{" "}
                    <span className="font-medium text-slate-800 dark:text-slate-200">View case</span> for each booking.
                  </CardDescription>
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-400">
                      <Sparkles className="h-3 w-3" />
                      Primary workspace
                    </span>
                  </div>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/how-it-works" className="group block">
              <Card className="h-full border-slate-200/90 bg-white/90 shadow-sm transition duration-300 hover:border-teal-300/80 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-teal-600/50">
                <CardHeader>
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 text-white">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <CardTitle className="flex items-center justify-between gap-2 text-lg">
                    How it works
                    <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Patient imaging flow, report tools, and how bookings connect to your dashboard.
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/60 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Patient-facing tools stay off your menu</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Imaging upload and report analysis are hidden for provider accounts so you stay in clinical context.
                </p>
              </div>
            </div>
            <Button asChild variant="outline" className="shrink-0 border-teal-200 bg-white hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
              <Link href="/professional">Open dashboard</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
