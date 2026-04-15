'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function TrustSection() {
  return (
    <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 bg-blue-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Image with decorative circles */}
          <div className="relative flex items-center justify-center">
            {/* Decorative blue circles */}
            <div className="absolute top-0 right-0 w-32 h-32 sm:w-40 sm:h-40 bg-blue-400/20 rounded-full blur-2xl" />
            <div className="absolute bottom-4 left-8 w-24 h-24 sm:w-32 sm:h-32 bg-blue-600/30 rounded-full blur-3xl" />
            
            {/* Circular image */}
            <div className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/patient-data.jpg"
                alt="Patient viewing medical data securely"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
              Your health.
              <br />
              Your data.
            </h2>
            
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              The confidentiality and security of your medical information is our top priority. We employ advanced encryption, HIPAA compliance, and strict data protection protocols to ensure your health information remains completely private and secure.
            </p>

            <Link href="/security-standards">
              <button className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-base sm:text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 w-fit">
                Learn Our Security Standards
                <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
