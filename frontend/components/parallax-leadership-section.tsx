import Link from "next/link"

export function ParallaxLeadershipSection() {
  return (
    <section className="relative w-full" style={{ minHeight: "420px" }}>
      {/* Parallax background image - sharp, no blur */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed md:bg-fixed bg-scroll"
        style={{
          backgroundImage: "url('/images/parallax-lab.jpg')",
        }}
        aria-hidden="true"
      />

      {/* Dark teal overlay - 55% height only, pure rgba, no blur */}
      <div
        className="absolute inset-x-0 top-0"
        style={{
          height: "55%",
          backgroundColor: "rgba(0, 77, 84, 0.85)",
        }}
        aria-hidden="true"
      />

      {/* Centered content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-28 md:py-36 lg:py-44 font-sans">
        <h2
          className="text-3xl md:text-4xl lg:text-5xl text-white mb-5 tracking-tight text-balance"
          style={{ fontWeight: 600 }}
        >
          Ready to Get Started?
        </h2>

        <p
          className="text-base md:text-lg leading-relaxed mb-10 max-w-2xl"
          style={{ fontWeight: 400, color: "rgba(255, 255, 255, 0.85)" }}
        >
          Upload your mammogram or breast imaging for AI classification, or use the home workspace for report-based
          risk assessment.
        </p>

        <Link
          href="/scan"
          className="inline-flex items-center justify-center px-10 py-3.5 text-base font-semibold transition-colors duration-300 hover:bg-slate-100"
          style={{
            backgroundColor: "#ffffff",
            color: "#0e9aa7",
            borderRadius: "0px",
          }}
        >
          Upload your scan
        </Link>
      </div>
    </section>
  )
}
