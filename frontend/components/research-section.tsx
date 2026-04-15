"use client"

import Image from "next/image"
import { Microscope, TrendingUp, Users, Brain } from "lucide-react"

export function ResearchSection() {
  const stats = [
    {
      icon: Users,
      label: "Patients Screened",
      value: "50,000+",
      color: "text-blue-600",
    },
    {
      icon: TrendingUp,
      label: "Detection Accuracy",
      value: "96.8%",
      color: "text-blue-600",
    },
    {
      icon: Brain,
      label: "AI Models Trained",
      value: "10,000+",
      color: "text-blue-600",
    },
    {
      icon: Microscope,
      label: "Research Cases",
      value: "25,000+",
      color: "text-blue-600",
    },
  ]

  return (
    <section className="py-16 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Research Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Powered by Advanced Medical Research
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg mb-4 leading-relaxed">
              Our AI system is built on decades of clinical research and machine learning innovations. We've analyzed
              millions of medical scans and patient records to create the most accurate breast cancer detection model.
            </p>
            <p className="text-gray-700 dark:text-gray-300 text-lg mb-6 leading-relaxed">
              Our quantum-inspired algorithms combine traditional machine learning with advanced pattern recognition,
              achieving detection rates that rival experienced radiologists.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold mt-1">
                  ✓
                </div>
                <span className="text-gray-700 dark:text-gray-300">FDA-compliant analysis protocols</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold mt-1">
                  ✓
                </div>
                <span className="text-gray-700 dark:text-gray-300">Peer-reviewed clinical validation</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold mt-1">
                  ✓
                </div>
                <span className="text-gray-700 dark:text-gray-300">HIPAA-certified data handling</span>
              </li>
            </ul>
          </div>
          <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="/images/research-lab.jpg"
              alt="Medical Research Laboratory"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
          </div>
        </div>

        {/* Cancer Awareness */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl order-last md:order-first">
            <Image
              src="/images/awareness.jpg"
              alt="Cancer Awareness Campaign"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Early Detection Saves Lives
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg mb-4 leading-relaxed">
              Breast cancer is one of the most prevalent cancers globally. Early detection dramatically improves
              survival rates and treatment outcomes.
            </p>
            <div className="bg-blue-50 dark:bg-blue-950 border-l-4 border-blue-600 p-6 mb-6 rounded-lg">
              <h3 className="font-bold text-blue-900 dark:text-blue-200 mb-2">Did You Know?</h3>
              <p className="text-blue-800 dark:text-blue-300">
                When breast cancer is detected early and before it has spread to the lymph nodes, the 5-year survival
                rate is approximately 99%. Early detection is crucial.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-4">Key Benefits of Our System:</h3>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold mt-1">
                  ✓
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">High Sensitivity</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Detects tumors as small as 2mm</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold mt-1">
                  ✓
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Reduced False Positives</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Minimizes unnecessary anxiety and follow-ups</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold mt-1">
                  ✓
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">24/7 Availability</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Instant analysis anytime, anywhere</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cancer Cells Visualization */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Understanding Breast Cancer Cells
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg mb-4 leading-relaxed">
              Our AI system analyzes mammographic images to identify suspicious patterns characteristic of breast
              cancer. The technology learns to recognize:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">•</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Microcalcifications</p>
                  <p className="text-gray-600 dark:text-gray-400">Tiny deposits that may indicate early cancer</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">•</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Mass Density Patterns</p>
                  <p className="text-gray-600 dark:text-gray-400">Abnormal tissue formations detected with high precision</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">•</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Architectural Distortion</p>
                  <p className="text-gray-600 dark:text-gray-400">Disruption of normal breast tissue structure</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">•</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Asymmetric Density</p>
                  <p className="text-gray-600 dark:text-gray-400">Uneven tissue development in one breast</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="/images/cancer-cells.jpg"
              alt="Cancer Cells Visualization"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-20 pt-16 border-t border-gray-200 dark:border-gray-700">
        <h3 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
          By The Numbers
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="text-center">
                <Icon className={`${stat.color} w-12 h-12 mx-auto mb-4`} />
                <p className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</p>
                <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
