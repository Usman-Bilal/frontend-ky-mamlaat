"use client"

import { Database, TrendingDown, Atom, Scale, Brain } from "lucide-react"

const steps = [
  {
    number: 1,
    title: "Data Encoding",
    description:
      "Patient lab values are normalized and encoded into a format suitable for machine learning processing.",
    features: ["Feature normalization", "Missing value handling", "Data validation"],
    icon: Database,
    color: "from-blue-500 to-cyan-500",
  },
  {
    number: 2,
    title: "PCA Feature Reduction",
    description:
      "Principal Component Analysis reduces the dimensionality while preserving the most important variance in the data.",
    features: ["Variance preservation", "Noise reduction", "Computational efficiency"],
    icon: TrendingDown,
    color: "from-purple-500 to-pink-500",
  },
  {
    number: 3,
    title: "Quantum Circuit Encoding",
    description:
      "Features are encoded into quantum states using parameterized quantum circuits for enhanced pattern recognition.",
    features: ["Quantum feature maps", "Entanglement layers", "Variational circuits"],
    icon: Atom,
    color: "from-green-500 to-emerald-500",
  },
  {
    number: 4,
    title: "SMOTE Balancing",
    description: "Synthetic Minority Over-sampling Technique ensures balanced training for unbiased predictions.",
    features: ["Class balancing", "Synthetic sample generation", "Improved sensitivity"],
    icon: Scale,
    color: "from-orange-500 to-red-500",
  },
  {
    number: 5,
    title: "Random Forest Prediction",
    description:
      "An ensemble of decision trees combines quantum-enhanced features to produce the final risk assessment.",
    features: ["Ensemble learning", "Feature importance", "Confidence scoring"],
    icon: Brain,
    color: "from-indigo-500 to-purple-500",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our hybrid quantum-classical machine learning pipeline combines cutting-edge quantum computing with proven
            classical algorithms for accurate breast cancer risk prediction.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative group">
                {/* Connection line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute left-[60px] top-[100px] w-0.5 h-[calc(100%+2rem)] bg-gradient-to-b from-primary/50 to-transparent" />
                )}

                <div className="flex flex-col md:flex-row gap-6 items-start">
                  {/* Step number and icon */}
                  <div className="flex-shrink-0">
                    <div
                      className={`relative w-[120px] h-[120px] rounded-2xl bg-gradient-to-br ${step.color} p-0.5 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                    >
                      <div className="w-full h-full bg-background rounded-2xl flex flex-col items-center justify-center">
                        <div className="text-3xl font-bold text-muted-foreground mb-1">Step {step.number}</div>
                        <Icon className={`w-8 h-8 bg-gradient-to-br ${step.color} bg-clip-text text-transparent`} />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-card border border-border rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 group-hover:border-primary/50">
                    <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                      <Icon className={`w-6 h-6 bg-gradient-to-br ${step.color} bg-clip-text text-transparent`} />
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-lg mb-4 leading-relaxed">{step.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.features.map((feature, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 bg-muted rounded-full text-sm font-medium text-foreground border border-border hover:border-primary/50 transition-colors"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary footer */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl border border-primary/20">
          <p className="text-center text-lg text-muted-foreground">
            This advanced pipeline achieves <strong className="text-foreground">high accuracy</strong> in risk
            prediction while maintaining <strong className="text-foreground">interpretability</strong> and
            <strong className="text-foreground"> clinical relevance</strong> for healthcare professionals.
          </p>
        </div>
      </div>
    </section>
  )
}
