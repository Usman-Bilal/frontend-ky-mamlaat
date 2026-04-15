'use client'

export function HowItWorksModern() {
  const steps = [
    {
      number: 1,
      title: 'Complete Your Profile',
      description:
        'Take a few minutes to fill out our secure form with your medical history and symptoms. Your information is encrypted and protected.',
    },
    {
      number: 2,
      title: 'Get AI-Powered Assessment',
      description:
        'Our advanced AI analyzes your data and provides an immediate risk assessment. You receive a personalized report within minutes.',
    },
    {
      number: 3,
      title: 'Connect with Specialists',
      description:
        'Based on your results, connect with board-certified physicians for consultation. Schedule appointments directly through our platform.',
    },
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Here's how it works
          </h2>
          <p className="text-xl text-gray-600">
            Simple, secure, and backed by medical expertise.
          </p>
        </div>

        {/* Steps and Phone Mockup */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                {/* Number Badge */}
                <div className="flex-shrink-0 flex items-start">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-teal-100 text-teal-700 font-bold text-lg">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="pt-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side - Phone Mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              {/* Phone Frame */}
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-3 shadow-2xl">
                {/* Notch and Screen */}
                <div className="bg-white rounded-3xl overflow-hidden">
                  {/* Phone Header with Notch */}
                  <div className="bg-teal-50 px-6 pt-4 pb-6 flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-900">9:41</span>
                    <div className="w-24 h-5 bg-black rounded-full"></div>
                    <span className="text-xs font-semibold text-gray-900">100%</span>
                  </div>

                  {/* Phone Content */}
                  <div className="px-6 py-8 bg-white">
                    {/* App Header */}
                    <div className="flex items-center gap-2 mb-8">
                      <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold">
                        BC
                      </div>
                      <span className="font-bold text-gray-900">BreastCare</span>
                    </div>

                    {/* Screen Content */}
                    <h4 className="font-bold text-lg text-gray-900 mb-4">Your Results</h4>

                    {/* Result Cards */}
                    <div className="space-y-4">
                      <div className="bg-teal-50 rounded-xl p-4 border border-teal-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-gray-700">Risk Level</span>
                          <span className="text-sm font-bold text-teal-600">Low</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-teal-600 h-2 rounded-full"
                            style={{ width: '25%' }}
                          ></div>
                        </div>
                      </div>

                      <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-gray-700">Next Steps</span>
                          <span className="text-sm font-bold text-orange-600">View</span>
                        </div>
                      </div>

                      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-gray-700">Specialist Consultation</span>
                          <span className="text-sm font-bold text-blue-600">Book</span>
                        </div>
                      </div>
                    </div>

                    {/* Button */}
                    <button className="w-full mt-6 bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition">
                      Download Results
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative Circle Background */}
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-teal-100 rounded-full opacity-50 -z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
