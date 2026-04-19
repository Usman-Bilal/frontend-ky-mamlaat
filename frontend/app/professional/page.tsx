"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Stethoscope, UserCircle } from "lucide-react"

type Summary = {
  profile: {
    specialty: string
    hospital: string
    experienceYears: number
    fee: number
    rating: number
    bio?: string
    address?: string
    languages: string[]
    qualifications: string[]
    schedule: { day: string; slots: string[] }[]
    available: boolean
    nextSlotNote?: string | null
  } | null
  user: { id: string; name: string; email: string }
  appointments: {
    id: string
    bookingId: string
    appointmentId: string
    patientName: string
    patientEmailMasked: string
    appointmentDate: string
    appointmentTime: string
    consultationType: string
    status: string
    totalAmount: number
    createdAt: string
  }[]
}

export default function ProfessionalDashboardPage() {
  const [data, setData] = useState<Summary | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const res = await fetch("/api/professional/summary", { credentials: "include" })
      const json = await res.json().catch(() => ({}))
      if (cancelled) return
      if (!res.ok) {
        setError(typeof json.error === "string" ? json.error : "Could not load dashboard")
        return
      }
      setData(json as Summary)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-10 pb-24">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm text-teal-700 dark:text-teal-300">
              <Stethoscope className="h-4 w-4" />
              Professional workspace
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">Provider dashboard</h1>
            <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
              Your profile and bookings. Use <span className="font-medium text-slate-800 dark:text-slate-200">View case</span>{" "}
              to open the full patient file for that appointment (demographics, archived scan images, classifier output,
              AI consultation text, and questionnaire risk runs).
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0 border-teal-300">
            <Link href="/healthcare">Back to provider home</Link>
          </Button>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {error}
          </div>
        )}

        {!data && !error && (
          <div className="flex justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
          </div>
        )}

        {data && (
          <div className="space-y-8">
            <Card className="border-teal-100 dark:border-teal-900/50">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-600 text-xl font-bold text-white">
                    <UserCircle className="h-9 w-9" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{data.user.name}</CardTitle>
                    <CardDescription className="text-base">{data.user.email}</CardDescription>
                    {data.profile && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Badge variant="secondary">{data.profile.specialty}</Badge>
                        <Badge variant="outline">{data.profile.hospital}</Badge>
                        {data.profile.available ? (
                          <Badge className="bg-emerald-600">Accepting bookings</Badge>
                        ) : (
                          <Badge variant="destructive">Unavailable</Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CardHeader>
              {data.profile && (
                <CardContent className="space-y-4 border-t border-slate-100 pt-6 dark:border-slate-800">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Experience</p>
                      <p className="text-lg font-semibold text-slate-900 dark:text-white">
                        {data.profile.experienceYears} years
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Consultation fee</p>
                      <p className="text-lg font-semibold text-slate-900 dark:text-white">
                        Rs. {data.profile.fee.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Rating</p>
                      <p className="text-lg font-semibold text-slate-900 dark:text-white">{data.profile.rating} / 5</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Languages</p>
                      <p className="text-lg font-semibold text-slate-900 dark:text-white">
                        {data.profile.languages.length ? data.profile.languages.join(", ") : "—"}
                      </p>
                    </div>
                  </div>
                  {data.profile.bio && <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{data.profile.bio}</p>}
                  {data.profile.qualifications.length > 0 && (
                    <div>
                      <p className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">Qualifications</p>
                      <ul className="list-inside list-disc text-sm text-slate-600 dark:text-slate-400">
                        {data.profile.qualifications.map((q, i) => (
                          <li key={i}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              )}
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Calendar className="h-5 w-5 text-teal-600" />
                  Booked appointments
                </CardTitle>
                <CardDescription>
                  Each row links to a dedicated case page for that booking (not a shared inbox list).
                </CardDescription>
              </CardHeader>
              <CardContent>
                {data.appointments.length === 0 ? (
                  <p className="text-sm text-slate-500">No appointments yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700">
                          <th className="py-2 pr-4 font-medium">Patient</th>
                          <th className="py-2 pr-4 font-medium">When</th>
                          <th className="py-2 pr-4 font-medium">Type</th>
                          <th className="py-2 pr-4 font-medium">Booking</th>
                          <th className="py-2 pr-4 font-medium">Total</th>
                          <th className="py-2 font-medium">Case</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.appointments.map((a) => (
                          <tr key={a.id} className="border-b border-slate-100 dark:border-slate-800">
                            <td className="py-3 pr-4">
                              <div className="font-medium text-slate-900 dark:text-white">{a.patientName}</div>
                              <div className="text-xs text-slate-500">{a.patientEmailMasked}</div>
                            </td>
                            <td className="py-3 pr-4 text-slate-700 dark:text-slate-300">
                              {a.appointmentDate} · {a.appointmentTime}
                            </td>
                            <td className="py-3 pr-4">{a.consultationType}</td>
                            <td className="py-3 pr-4 font-mono text-xs">{a.bookingId}</td>
                            <td className="py-3 pr-4">Rs. {a.totalAmount.toFixed(0)}</td>
                            <td className="py-3">
                              <Button asChild size="sm" className="bg-teal-700 text-white hover:bg-teal-800">
                                <Link href={`/professional/cases/${a.id}`}>View case</Link>
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>

          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
