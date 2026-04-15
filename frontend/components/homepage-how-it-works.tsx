'use client'

const steps = [
  {
    number: '1',
    title: 'Answer a few questions',
    description:
      'Take a few minutes to fill out our secure, private form. Your answers help us understand your health profile and medical history to generate accurate predictions.',
  },
  {
    number: '2',
    title: 'Upload medical images',
    description:
      'Upload your mammogram or medical scans. Our AI analyzes the images using advanced computer vision technology for comprehensive assessment.',
  },
  {
    number: '3',
    title: 'Get personalized insights',
    description:
      'Receive detailed risk analysis, personalized recommendations, and guidance from our AI system. Get actionable insights delivered securely to your account.',
  },
]

export function HomepageHowItWorks() {
  return (
    <section className="relative py-20 md:py-28 px-4 bg-white overflow-hidden">
      {/* Spotlight effect backgrounds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -right-64 w-96 h-96 rounded-full blur-3xl opacity-15" style={{ backgroundColor: "#0097a9" }}></div>
        <div className="absolute bottom-1/4 -left-32 w-80 h-80 rounded-full blur-3xl opacity-10" style={{ backgroundColor: "#00b4cc" }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
            Here's how it works
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            Quick and easy assessment. No insurance required.
          </p>
        </div>

        {/* Steps and Phone Mockup */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Steps with Stepper Progress */}
          <div className="space-y-0">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Vertical line connector */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-24 w-1 h-20" style={{ backgroundImage: "linear-to-b(#0097a9, #00b4cc)" }}></div>
                )}

                <div className="flex gap-6 pb-12">
                  {/* Step Number Badge with Spotlight Effect */}
                  <div className="flex-shrink-0 relative">
                    <div className="absolute inset-0 rounded-full blur-lg opacity-30 w-20 h-20" style={{ backgroundColor: "#0097a9" }}></div>
                    <div className="relative flex items-center justify-center w-20 h-20 rounded-full text-white font-bold text-3xl shadow-lg ring-4" style={{ backgroundImage: "linear-to-br(#0097a9, #007a8a)", color: "#ffffff", ringColor: "#e0f7f9" }}>
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-base">
                      {step.description}
                    </p>
                    
                    {/* Progress indicator */}
                    <div className="flex items-center gap-2 mt-4">
                      <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${((index + 1) / steps.length) * 100}%`, backgroundImage: "linear-to-r(#0097a9, #007a8a)" }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold" style={{ color: "#0097a9" }}>
                        {Math.round(((index + 1) / steps.length) * 100)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Phone Mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              {/* Phone Frame - Premium mockup */}
              <div className="bg-black rounded-[3rem] shadow-2xl overflow-hidden border-[12px] border-black">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-black rounded-b-3xl z-20"></div>

                {/* Inner frame with screen content */}
                <div className="w-full bg-gradient-to-br from-white via-slate-50 to-white rounded-[2.4rem] p-6 pt-8 aspect-video flex flex-col min-h-96">
                  {/* App Header */}
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ backgroundImage: "linear-to-br(#0097a9, #007a8a)" }}>
                      AI
                    </div>
                    <span className="font-bold text-gray-900">BreastCare AI</span>
                  </div>

                  {/* Screen Title */}
                  <h3 className="font-bold text-lg text-gray-900 mb-4">Your Assessment</h3>

                  {/* Progress Steps */}
                  <div className="space-y-3 flex-1">
                    {/* Step 1 - Completed */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundImage: "linear-to-br(#0097a9, #007a8a)" }}>
                        ✓
                      </div>
                      <div className="flex-1">
                        <div className="h-2.5 rounded w-20" style={{ backgroundColor: "#00b4cc" }}></div>
                      </div>
                    </div>

                    {/* Step 2 - In Progress */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold animate-pulse" style={{ backgroundColor: "#e0f7f9", color: "#0097a9" }}>
                        2
                      </div>
                      <div className="flex-1">
                        <div className="h-2.5 rounded w-32" style={{ backgroundColor: "#b3ebf0" }}></div>
                      </div>
                    </div>

                    {/* Step 3 - Pending */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs font-bold">
                        3
                      </div>
                      <div className="flex-1">
                        <div className="h-2.5 bg-gray-200 rounded w-16"></div>
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full mt-6 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl" style={{ backgroundImage: "linear-to-r(#0097a9, #007a8a)" }}>
                    Continue Assessment
                  </button>
                </div>
              </div>

              {/* Spotlight glow around phone */}
              <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-20 -z-10" style={{ backgroundColor: "#00b4cc" }}></div>
              <div className="absolute -top-20 -left-20 w-48 h-48 rounded-full blur-3xl opacity-15 -z-10" style={{ backgroundColor: "#0097a9" }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
