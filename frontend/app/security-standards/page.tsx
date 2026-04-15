'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Shield, Lock, Eye } from 'lucide-react'

export default function SecurityStandardsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link href="/">
          <button className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">
            <ArrowLeft size={20} />
            Back to Home
          </button>
        </Link>
      </div>

      {/* Hero Section with Light Cyan Background */}
      <section className="bg-cyan-100 dark:bg-slate-800 py-16 sm:py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-4">
                Respect for the confidentiality and security of your data is at the heart of our mission.
              </p>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                Your health,
              </h1>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
                <span className="text-blue-600">your data</span>
              </h1>
            </div>

            {/* Right Image */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-md h-80 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/security-standards.jpg"
                  alt="Patient viewing secure health data"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Guides Our Choices - Dark Section */}
      <section className="bg-slate-900 dark:bg-slate-950 py-16 sm:py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              What guides our choices
            </h2>
          </div>

          {/* Three Principle Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Security First */}
            <div className="bg-blue-950 rounded-lg p-8 border border-blue-800">
              <div className="flex items-center gap-3 mb-4">
                <Shield size={28} className="text-yellow-400" />
                <span className="text-xs font-bold text-yellow-400 tracking-widest">SECURITY FIRST</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Confidentiality and security
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Your data is protected from design stage. Security is integrated into every decision we make.
              </p>
            </div>

            {/* Real-Time Security */}
            <div className="bg-blue-950 rounded-lg p-8 border border-blue-800">
              <div className="flex items-center gap-3 mb-4">
                <Lock size={28} className="text-yellow-400" />
                <span className="text-xs font-bold text-yellow-400 tracking-widest">REAL-TIME SECURITY</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Data encryption and protection
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Your medical information is encrypted and continuously protected against all threats.
              </p>
            </div>

            {/* Transparency */}
            <div className="bg-blue-950 rounded-lg p-8 border border-blue-800">
              <div className="flex items-center gap-3 mb-4">
                <Eye size={28} className="text-yellow-400" />
                <span className="text-xs font-bold text-yellow-400 tracking-widest">TRANSPARENCY</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                You remain in control
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Complete transparency and control. You decide how your health data is used at all times.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Access the Essentials - Grid Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Access the essentials
            </h2>
          </div>

          {/* Essentials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Security and Confidentiality */}
            <div className="group">
              <div className="relative h-64 rounded-lg overflow-hidden shadow-lg mb-4 group-hover:shadow-xl transition-shadow">
                <Image
                  src="/images/security-confidentiality.jpg"
                  alt="Security and Confidentiality"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Security and Confidentiality
              </h3>
              <Link href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Discover our measures →
              </Link>
            </div>

            {/* Data and Innovation */}
            <div className="group">
              <div className="relative h-64 rounded-lg overflow-hidden shadow-lg mb-4 group-hover:shadow-xl transition-shadow">
                <Image
                  src="/images/data-innovation.jpg"
                  alt="Data and Innovation"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Data and Innovation
              </h3>
              <Link href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                How we use your data →
              </Link>
            </div>

            {/* Certifications and Compliance */}
            <div className="group">
              <div className="relative h-64 rounded-lg overflow-hidden shadow-lg mb-4 group-hover:shadow-xl transition-shadow">
                <Image
                  src="/images/certifications-compliance.jpg"
                  alt="Certifications and Compliance"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Certifications and Compliance
              </h3>
              <Link href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Our certifications →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-cyan-50 dark:bg-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Try secure scan analysis
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Upload imaging for AI classification under the same security standards described on this page
          </p>
          <Link href="/scan">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95">
              Open imaging analysis
              <ArrowLeft size={20} className="rotate-180" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  )
}
