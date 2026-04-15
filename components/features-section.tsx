"use client"
import { Upload, MessageCircle, BarChart3, Shield, Cpu, Zap } from "lucide-react"

const features = [
  {
    icon: Upload,
    title: "Medical File Upload",
    description: "Upload medical records and images for comprehensive analysis",
  },
  {
    icon: Cpu,
    title: "Quantum-Inspired AI",
    description: "Advanced algorithms inspired by quantum computing principles",
  },
  {
    icon: BarChart3,
    title: "Risk Visualization",
    description: "Clear visualizations of Low/Medium/High risk levels",
  },
  {
    icon: MessageCircle,
    title: "AI Chatbot",
    description: "Interactive assistant for FAQs and educational guidance",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "HIPAA-compliant data handling and encryption",
  },
  {
    icon: Zap,
    title: "Real-Time Analysis",
    description: "Fast processing and immediate risk assessment results",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 bg-background dark:bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Core Features</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div key={i} className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition">
                <Icon className="text-secondary mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
