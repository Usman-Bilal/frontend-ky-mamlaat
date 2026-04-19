import Image from "next/image"
import Link from "next/link"

const blogs = [
  {
    id: 1,
    image: "/images/blog-cancer-screening.jpg",
    alt: "Medical researchers working on cancer screening technology in a laboratory",
    title: "A sharper lens on screening",
    description:
      "Multi-layered models and calmer interfaces help surface early signals without drowning clinicians or patients in noise.",
  },
  {
    id: 2,
    image: "/images/blog-early-detection.jpg",
    alt: "Doctor consulting with patient about early cancer detection results",
    title: "Why timing still matters",
    description:
      "Earlier stages remain strongly associated with better outcomes. We focus on explainable summaries you can discuss with your care team.",
  },
]

export function CancerBlogsSection() {
  return (
    <section className="border-y border-slate-200/80 bg-gradient-to-b from-white to-slate-50 py-16 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">Perspective</h2>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-4xl">Science, made legible</p>
          <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Short reads on how we think about screening narratives and what responsible AI can look like in breast
            imaging workflows.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition hover:border-teal-200/80 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-teal-700/60"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-80 transition group-hover:opacity-90" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-2xl">{blog.title}</h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600 dark:text-slate-300">{blog.description}</p>
                <Link
                  href="/how-it-works"
                  className="mt-6 inline-flex w-fit items-center gap-1 text-sm font-semibold text-teal-700 underline-offset-4 hover:text-teal-900 hover:underline dark:text-teal-400 dark:hover:text-teal-300"
                >
                  How the platform works
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
