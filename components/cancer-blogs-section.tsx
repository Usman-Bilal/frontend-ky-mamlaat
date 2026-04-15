import Image from "next/image"

const blogs = [
  {
    id: 1,
    image: "/images/blog-cancer-screening.jpg",
    alt: "Medical researchers working on cancer screening technology in a laboratory",
    title: "A Novel Approach to Screening",
    description:
      "Our intelligent screening platform uses advanced multiomics technology to detect cancer in its earliest, most treatable stages, giving patients the best chance at successful treatment.",
  },
  {
    id: 2,
    image: "/images/blog-early-detection.jpg",
    alt: "Doctor consulting with patient about early cancer detection results",
    title: "Early Detection Saves Lives",
    description:
      "Research shows that detecting breast cancer at stage I has a 5-year survival rate of over 99%. Our AI-powered risk assessment helps identify potential concerns before they become critical.",
  },
]

export function CancerBlogsSection() {
  return (
    <section className="py-20 px-4 bg-[#f0f2f4]">
      <div className="max-w-6xl mx-auto flex flex-col gap-20">
        {blogs.map((blog, index) => (
          <div
            key={blog.id}
            className={`flex flex-col items-center gap-10 md:gap-16 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Circular image */}
            <div className="flex-shrink-0">
              <div
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 relative"
                style={{ borderColor: "#0e9aa7" }}
              >
                <Image
                  src={blog.image}
                  alt={blog.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 256px, (max-width: 768px) 320px, 384px"
                />
              </div>
            </div>

            {/* Text content */}
            <div className="flex-1 text-center md:text-left max-w-lg">
              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 leading-tight text-balance"
                style={{ color: "#4a6741" }}
              >
                {blog.title}
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-slate-600">
                {blog.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
