"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Footer() {
  const pathname = usePathname()
  const workspaceHref = pathname.startsWith("/patient")
    ? "/patient#workspace"
    : pathname.startsWith("/professional") || pathname.startsWith("/healthcare")
      ? "/healthcare#workspace"
      : "/#workspace"

  return (
    <footer className="border-t border-slate-800 bg-gray-900 py-16 text-gray-100 dark:border-slate-950 dark:bg-black px-4">
      <div className="max-w-7xl mx-auto">
        {/* Medical Disclaimer */}
        <div className="bg-teal-900/30 border border-teal-700 rounded-2xl p-6 mb-12">
          <h3 className="text-lg font-bold text-teal-400 mb-2">Medical Disclaimer</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            This AI-powered tool is designed to support healthcare professionals and patients in decision-making. 
            It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with 
            qualified healthcare providers for medical concerns. Our system has undergone extensive validation and 
            maintains HIPAA compliance for data security.
          </p>
        </div>

        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">BreastCare AI</h4>
            <p className="text-gray-400 leading-relaxed">
              Advancing healthcare with quantum-inspired AI for early breast cancer detection and personalized care.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/scan" className="hover:text-teal-400 transition">
                  Imaging analysis
                </Link>
              </li>
              <li>
                <Link href={workspaceHref} className="hover:text-teal-400 transition">
                  Workspace
                </Link>
              </li>
              <li>
                <Link href="/medical-report-analysis" className="hover:text-teal-400 transition">
                  Medical report analysis
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-teal-400 transition">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Research
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/security-standards" className="hover:text-teal-400 transition">
                  Privacy & Security
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} CancerPredict AI. All rights reserved. Medical-grade security certified.</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <span className="text-xs md:text-sm">FDA Compliant</span>
              <span className="text-xs md:text-sm">HIPAA Certified</span>
              <span className="text-xs md:text-sm">ISO 27001</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
