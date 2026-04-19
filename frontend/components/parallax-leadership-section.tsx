import Link from "next/link"

export function ParallaxLeadershipSection() {
  return (
    <section className="relative min-h-[420px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-scroll md:bg-fixed"
        style={{
          backgroundImage: "url('/images/parallax-lab.jpg')",
        }}
        aria-hidden
      />

      <div
        className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-teal-950/55 to-slate-950/75"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-[420px] flex-col items-center justify-center px-6 py-24 text-center md:py-32">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal-200/90">Clinical workflow</p>
        <h2 className="mb-5 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl">
          Ready when you are
        </h2>

        <p className="mb-10 max-w-2xl text-pretty text-base leading-relaxed text-white/85 md:text-lg">
          Create an account to run imaging classification, optional report analysis, and specialist discovery—in one
          guided path instead of scattered tabs.
        </p>

        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
          <Link
            href="/signup"
            className="inline-flex min-w-[200px] items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-semibold text-teal-800 shadow-lg transition hover:bg-teal-50"
          >
            Create free account
          </Link>
          <Link
            href="/signin"
            className="inline-flex min-w-[200px] items-center justify-center rounded-full border border-white/35 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
          >
            Sign in
          </Link>
        </div>
      </div>
    </section>
  )
}
