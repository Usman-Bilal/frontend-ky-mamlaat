'use client'

import { Activity, Zap, Shield } from 'lucide-react'

export function FeaturesStatsSection() {
  const features = [
    {
      icon: Activity,
      title: 'Early Detection Made Simple',
      description: 'Upload your medical reports and get instant AI-powered analysis. Our system processes mammograms and clinical data in seconds to provide accurate risk assessments.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Zap,
      title: 'Quantum-Inspired AI Technology',
      description: 'Leveraging advanced quantum-classical algorithms, our system analyzes tissue patterns with 96.8% accuracy, detecting microstructures invisible to traditional screening.',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: Shield,
      title: 'Clinical-Grade Accuracy',
      description: 'Validated across 25,000+ research cases with FDA-compliant analysis. Our AI works alongside healthcare professionals to ensure comprehensive patient care and peace of mind.'
    }
  ]

  const stats = [
    {
      number: '96.8%',
      label: 'Detection Accuracy',
      description: 'Across diverse patient demographics'
    },
    {
      number: '50,000+',
      label: 'Patients Screened',
      description: 'Successfully analyzed with our system'
    },
    {
      number: '25,000+',
      label: 'Research Cases',
      description: 'Clinical validation dataset'
    }
  ]

  return (
    <div className="w-full bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 py-16 md:py-24">
      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-slate-600 dark:text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
          Advanced technology meets compassionate care. Detect breast cancer early with confidence.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500"
              >
                <div className="flex justify-center mb-6">
                  <div className={`p-4 rounded-full bg-gradient-to-br ${feature.color || 'from-blue-400 to-cyan-500'} text-white transform group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>


      </div>
    </div>
  )
}
