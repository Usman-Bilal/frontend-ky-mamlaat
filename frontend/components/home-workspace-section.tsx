"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  LayoutDashboard,
  FileSearch,
  Scan,
  BookOpen,
  ArrowRight,
  Sparkles,
  Stethoscope,
} from "lucide-react"
import { usePathname } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const patientTools = [
  {
    href: "/scan",
    title: "Imaging analysis",
    description:
      "Sign in required. Upload a mammogram or breast imaging study; our model classifies findings with ResNet and a quantum-inspired layer—in seconds.",
    icon: Scan,
    emphasis: true,
  },
  {
    href: "/medical-report-analysis",
    title: "Medical report analysis",
    description:
      "Upload clinical documents for AI-assisted extraction and a structured breast cancer risk assessment form.",
    icon: FileSearch,
    emphasis: false,
  },
  {
    href: "/how-it-works",
    title: "How it works",
    description: "Learn how CancerPredict AI supports your care journey.",
    icon: BookOpen,
    emphasis: false,
  },
]

const healthcareTools = [
  {
    href: "/professional",
    title: "Provider dashboard",
    description:
      "View your public profile fields, appointments booked with you, and shared patient clinical activity (AI consults, imaging summaries, risk runs).",
    icon: Stethoscope,
    emphasis: true,
  },
  {
    href: "/how-it-works",
    title: "How it works",
    description: "See how patients use imaging and report tools alongside specialist booking.",
    icon: BookOpen,
    emphasis: false,
  },
]

export function HomeWorkspaceSection() {
  const pathname = usePathname()
  const [userName, setUserName] = useState<string | null>(null)
  const [role, setRole] = useState<"patient" | "healthcare" | null>(null)

  useEffect(() => {
    const u = getCurrentUser()
    setUserName(u?.name ?? null)
    setRole(u?.role ?? null)
  }, [pathname])

  const tools = role === "healthcare" ? healthcareTools : patientTools

  return (
    <section
      id="workspace"
      className="scroll-mt-16 border-y border-teal-100/80 bg-gradient-to-br from-teal-50 via-white to-slate-50 py-14 dark:border-teal-900/30 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 md:py-16"
    >
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm text-teal-700 dark:text-teal-300">
            <LayoutDashboard className="h-4 w-4" />
            Your workspace
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent sm:text-4xl">
            {role === "healthcare" ? "Professional workspace" : "Imaging analysis & clinical tools"}
          </h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            {userName ? (
              role === "healthcare" ? (
                <>
                  Welcome,{" "}
                  <span className="font-medium text-gray-900 dark:text-gray-100">{userName}</span>. Your patient-facing
                  imaging and report tools are hidden here; open your provider dashboard for bookings and shared patient
                  activity.
                </>
              ) : (
                <>
                  Welcome back,{" "}
                  <span className="font-medium text-gray-900 dark:text-gray-100">{userName}</span>. Start with imaging
                  analysis, or open report-based risk assessment when you need it.
                </>
              )
            ) : (
              <>
                Sign in to use imaging analysis and medical report analysis. Create an account or sign in to upload scans
                and run assessments.
              </>
            )}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(({ href, title, description, icon: Icon, emphasis }) => (
            <Link key={href} href={href} className="group block h-full">
              <Card
                className={`h-full border-slate-200 bg-white/90 transition-all duration-300 hover:shadow-lg hover:border-teal-300 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-teal-700 ${
                  emphasis
                    ? "ring-1 ring-teal-500/20 dark:ring-teal-500/25"
                    : ""
                }`}
              >
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-500/10 text-teal-700 dark:text-teal-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="flex items-center justify-between gap-2 text-lg">
                    {title}
                    <ArrowRight className="h-4 w-4 shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {description}
                  </CardDescription>
                  {emphasis && (
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-300">
                        <Sparkles className="h-3 w-3" />
                        Primary feature
                      </span>
                    </div>
                  )}
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-slate-200 bg-white/70 p-6 dark:border-slate-800 dark:bg-slate-900/50">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {role === "healthcare" ? (
              <>
                Manage your practice presence in{" "}
                <Link href="/professional" className="font-medium text-teal-700 hover:underline dark:text-teal-400">
                  Provider dashboard
                </Link>
                .
              </>
            ) : (
              <>
                Need an appointment?{" "}
                <Link href="/recommendations" className="font-medium text-teal-700 hover:underline dark:text-teal-400">
                  Browse specialists
                </Link>{" "}
                (patient accounts) or book with a provider after your assessment.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
