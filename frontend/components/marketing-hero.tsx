"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react"

/**
 * Public marketing hero — guests only (logged-in users are redirected from `/`).
 */
export function MarketingHero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pb-16 pt-4 md:pb-24 md:pt-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.65]"
        aria-hidden
        style={{
          backgroundImage: `
            radial-gradient(ellipse 90% 55% at 10% 0%, rgba(45, 212, 191, 0.22), transparent 55%),
            radial-gradient(ellipse 70% 50% at 90% 10%, rgba(6, 182, 212, 0.18), transparent 50%),
            radial-gradient(ellipse 50% 40% at 50% 100%, rgba(15, 118, 110, 0.25), transparent 55%)
          `,
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="max-w-xl lg:max-w-none">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5 text-sm text-teal-100/95 shadow-sm backdrop-blur-md">
            <Sparkles className="h-4 w-4 shrink-0 text-teal-300" aria-hidden />
            <span>Imaging intelligence · Patient-centered design</span>
          </div>

          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl md:leading-[1.08]">
            Breast imaging insights,{" "}
            <span className="bg-gradient-to-r from-teal-200 to-cyan-200 bg-clip-text text-transparent">
              composed for real conversations.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-slate-300 sm:text-lg md:mt-8">
            Upload screening or diagnostic images for fast, structured classification—then layer optional report
            analysis and AI-guided context. Built for calm, legible workflows—not noisy dashboards.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-500 px-7 py-3.5 text-base font-semibold text-slate-950 shadow-lg shadow-teal-900/40 transition hover:bg-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              Create free account
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/signin"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Sign in
            </Link>
            <Link
              href="/#workspace"
              className="inline-flex items-center justify-center gap-1 text-sm font-medium text-teal-200/90 underline-offset-4 hover:text-white hover:underline sm:ml-1"
            >
              See what&apos;s inside
              <ChevronDown className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 text-center sm:max-w-md sm:text-left">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">Focus</dt>
              <dd className="mt-1 text-sm font-semibold text-white">Mammography-style imaging</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">Workflow</dt>
              <dd className="mt-1 text-sm font-semibold text-white">Upload → classify → consult</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">Privacy</dt>
              <dd className="mt-1 text-sm font-semibold text-white">Session-aware access</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
          <div
            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-teal-500/20 via-cyan-500/10 to-transparent blur-2xl md:-inset-8"
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40 shadow-2xl shadow-black/50 ring-1 ring-white/5 backdrop-blur-sm">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/hero-slide-1.jpg"
                alt="Clinical setting for breast imaging review"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-sm font-medium text-white/90">Designed for clarity under time pressure.</p>
                <p className="mt-1 text-xs text-slate-300">Coursework / demo stack — not a substitute for regulated PACS or radiology reads.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
