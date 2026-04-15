"use client"

import Link from "next/link"
import { ArrowRight, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
}

/** Shown after a successful “Consult with AI” so users can open the specialist directory / booking flow. */
export function SpecialistBookingCta({ className }: Props) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-teal-200/90 bg-gradient-to-br from-teal-50 via-white to-cyan-50 p-6 shadow-lg ring-1 ring-teal-100/80 dark:border-teal-900/50 dark:from-teal-950/40 dark:via-slate-900/80 dark:to-cyan-950/30 dark:ring-teal-900/40",
        "animate-in fade-in slide-in-from-bottom-3 duration-500",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-md">
            <UserRound className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">
              Step 3
            </p>
            <h4 className="text-lg font-bold text-gray-900 dark:text-gray-50">Consult a Medical Specialist</h4>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Browse recommended specialists, view profiles, and continue to booking when you are ready.
            </p>
          </div>
        </div>
        <Button
          asChild
          size="lg"
          className="w-full shrink-0 gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md hover:from-teal-500 hover:to-cyan-500 sm:w-auto"
        >
          <Link href="/recommendations">
            Consult a Medical Specialist
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
