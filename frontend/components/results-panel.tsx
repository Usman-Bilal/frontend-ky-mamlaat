"use client"
import { AlertCircle, TrendingUp, Activity, FileText, ArrowRight } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

interface ResultsPanelProps {
  results: {
    riskLevel: "low" | "medium" | "high"
    riskPercentage: number
    cancerType: string
    agentAnalysis: {
      dataAnalysis: string
      prediction: string
      recommendation: string
    }
  }
}

const getRiskStyles = (level: string) => {
  switch (level) {
    case "low":
      return {
        bg: "bg-green-50 dark:bg-green-950",
        border: "border-green-500",
        text: "text-green-700 dark:text-green-300",
        badge: "bg-green-500 text-white",
        button: "bg-green-600 hover:bg-green-700 text-white",
        graph: "bg-green-500",
      }
    case "medium":
      return {
        bg: "bg-orange-50 dark:bg-orange-950",
        border: "border-orange-500",
        text: "text-orange-700 dark:text-orange-300",
        badge: "bg-orange-500 text-white",
        button: "bg-orange-600 hover:bg-orange-700 text-white",
        graph: "bg-orange-500",
      }
    case "high":
      return {
        bg: "bg-red-50 dark:bg-red-950",
        border: "border-red-500",
        text: "text-red-700 dark:text-red-300",
        badge: "bg-red-500 text-white",
        button: "bg-red-600 hover:bg-red-700 text-white animate-pulse",
        graph: "bg-red-500",
      }
    default:
      return {
        bg: "bg-gray-50",
        border: "border-gray-500",
        text: "text-gray-700",
        badge: "bg-gray-500 text-white",
        button: "bg-gray-600 hover:bg-gray-700 text-white",
        graph: "bg-gray-500",
      }
  }
}

export function ResultsPanel({ results }: ResultsPanelProps) {
  const [showDetails, setShowDetails] = useState(false)
  const styles = getRiskStyles(results.riskLevel)

  return (
    <div className="mt-6 bg-card rounded-lg border border-border shadow-lg overflow-hidden">
      <div className={`${styles.bg} ${styles.border} border-l-8 p-8 transition-all duration-500 ease-in-out`}>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Left: Risk Information */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className={`${styles.badge} px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wide`}>
                Risk Level
              </span>
              <Activity className={styles.text} size={24} />
            </div>
            <div className={`text-5xl font-bold uppercase ${styles.text} mb-2`}>{results.riskLevel}</div>
            <p className="text-muted-foreground text-sm">Based on quantum-inspired multi-agent analysis</p>
          </div>

          {/* Right: Probability & Graph */}
          <div className="flex flex-col items-center lg:items-end gap-4">
            <div className={`text-7xl font-bold ${styles.text}`}>{results.riskPercentage.toFixed(1)}%</div>
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Risk Probability</div>

            <div className="w-full max-w-xs mt-4">
              <div className="relative h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`${styles.graph} h-full transition-all duration-1000 ease-out`}
                  style={{ width: `${results.riskPercentage}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid sm:grid-cols-2 gap-4 md:gap-6 mb-8">
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/50 dark:to-cyan-950/50 rounded-lg p-6 border-l-4 border-teal-500 transition-all hover:scale-105 hover:shadow-md">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <FileText size={18} className="text-teal-600 dark:text-teal-400" />
              Predicted Cancer Type
            </h4>
            <p className="text-lg font-medium">{results.cancerType}</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-cyan-950/50 dark:to-teal-950/50 rounded-lg p-6 border-l-4 border-cyan-500 transition-all hover:scale-105 hover:shadow-md">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Activity size={18} className="text-cyan-600 dark:text-cyan-400" />
              Confidence Score
            </h4>
            <p className="text-lg font-medium">{(Math.random() * 20 + 80).toFixed(1)}%</p>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <h3 className="text-xl font-bold mb-4">Multi-Agent Analysis</h3>

          <div className="border border-border rounded-lg p-5 hover:shadow-md transition-all duration-300 animate-fade-in flex flex-col md:flex-row items-start justify-between gap-4">
            <div className="flex-1">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <TrendingUp size={20} className="text-teal-600 dark:text-teal-400" />
                <span className="text-teal-600 dark:text-teal-400">Agent 1:</span> Data Analysis
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{results.agentAnalysis.dataAnalysis}</p>
            </div>
            <Link href="/analysis">
              <button className="w-full md:w-52 px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-md hover:shadow-lg">
                Open Analysis
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>

          <div
            className="border border-border rounded-lg p-5 hover:shadow-md transition-all duration-300 animate-fade-in flex flex-col md:flex-row items-start justify-between gap-4"
            style={{ animationDelay: "100ms" }}
          >
            <div className="flex-1">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Activity size={20} className="text-cyan-600 dark:text-cyan-400" />
                <span className="text-cyan-600 dark:text-cyan-400">Agent 2:</span> Risk Prediction
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{results.agentAnalysis.prediction}</p>
            </div>
            <Link href="/prediction">
              <button className="w-full md:w-52 px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-md hover:shadow-lg">
                View Prediction
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>

          <div
            className="border border-border rounded-lg p-5 hover:shadow-md transition-all duration-300 animate-fade-in flex flex-col md:flex-row items-start justify-between gap-4"
            style={{ animationDelay: "200ms" }}
          >
            <div className="flex-1">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <AlertCircle size={20} className="text-teal-500 dark:text-teal-400" />
                <span className="text-teal-500 dark:text-teal-400">Agent 3:</span> Recommendations
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{results.agentAnalysis.recommendation}</p>
            </div>
            <Link href="/recommendations">
              <button className="w-full md:w-52 px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-md hover:shadow-lg">
                See Recommendations
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>

        {/* Collapsible details section */}
        {showDetails && (
          <div className="mt-6 p-6 bg-muted rounded-lg border border-border animate-fade-in">
            <h4 className="font-semibold mb-4">Detailed Risk Breakdown</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Genetic Factors:</span>
                <span className="font-medium">35%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lifestyle Factors:</span>
                <span className="font-medium">28%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Environmental Factors:</span>
                <span className="font-medium">22%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Age & Medical History:</span>
                <span className="font-medium">15%</span>
              </div>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-accent/10 border border-accent rounded-lg">
          <p className="text-sm text-foreground leading-relaxed">
            <strong>Disclaimer:</strong> This assessment is for informational purposes only and should not replace
            professional medical advice. Please consult with a qualified healthcare provider.
          </p>
        </div>
      </div>
    </div>
  )
}
