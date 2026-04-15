"use client"

import Image from "next/image"
import { Star } from "lucide-react"

export function DoctorsTestimonials() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Mitchell",
      specialty: "Breast Oncologist",
      image: "/images/doctor-1.jpg",
      quote:
        "This AI system has significantly improved our diagnostic accuracy. The multi-agent analysis provides comprehensive insights that complement traditional screening methods perfectly.",
      rating: 5,
    },
    {
      id: 2,
      name: "Dr. James Chen",
      specialty: "Radiologist",
      image: "/images/doctor-2.jpg",
      quote:
        "The automated risk assessment helps us prioritize high-risk cases efficiently. Early detection capabilities have proven invaluable in our practice.",
      rating: 5,
    },
    {
      id: 3,
      name: "Dr. Amira Patel",
      specialty: "Surgical Oncologist",
      image: "/images/doctor-3.jpg",
      quote:
        "Working with AI-driven analysis has reduced our patient consultation time while improving treatment planning. Highly recommended for modern clinics.",
      rating: 5,
    },
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-blue-50 dark:from-slate-900 dark:to-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Trusted by Healthcare Professionals
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Leading doctors and oncologists worldwide trust our AI system for accurate early detection
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-blue-100 dark:border-blue-900"
            >
              {/* Doctor Image */}
              <div className="relative h-64 w-full overflow-hidden bg-gradient-to-b from-blue-100 to-blue-50">
                <Image
                  src={doctor.image || "/placeholder.svg"}
                  alt={doctor.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{doctor.name}</h3>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-4">{doctor.specialty}</p>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: doctor.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 dark:text-gray-300 text-sm italic leading-relaxed">
                  "{doctor.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
