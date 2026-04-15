"use client"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { ArrowLeft, Download } from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { dummyPredictionData } from "@/lib/dummy-data"

export default function PredictionPage() {
  const router = useRouter()
  const data = dummyPredictionData

  const handleExportReport = () => {
    alert("Export will be enabled after backend integration.")
  }

  const handleBack = () => {
    router.push("/results")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Navigation />

      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium hover:underline transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Results
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2 text-slate-900 dark:text-white">Risk Prediction Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            AI-powered risk assessment using quantum-inspired multi-class classifier
          </p>
        </div>

        {/* Risk Badge */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl shadow-lg p-8 text-white">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-white/80 mb-2 text-sm font-medium">Risk Level</p>
              <p className="text-5xl font-bold uppercase">{data.riskLevel}</p>
            </div>
            <div>
              <p className="text-white/80 mb-2 text-sm font-medium">Risk Probability</p>
              <p className="text-5xl font-bold">{data.riskProbability}%</p>
            </div>
          </div>
        </div>

        {/* Risk Trend Chart */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Risk Prediction Trend</h2>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data.riskTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="risk" stroke="#ef4444" strokeWidth={3} dot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Probability Breakdown */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Probability Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.probabilityBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="level" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="percentage" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Confusion Matrix */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Model Confusion Matrix</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Predicted</th>
                  <th className="text-center py-3 px-4 font-semibold text-slate-900 dark:text-white">Actual Low</th>
                  <th className="text-center py-3 px-4 font-semibold text-slate-900 dark:text-white">Actual Medium</th>
                  <th className="text-center py-3 px-4 font-semibold text-slate-900 dark:text-white">Actual High</th>
                </tr>
              </thead>
              <tbody>
                {data.confusionMatrix.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                  >
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">{row.predicted}</td>
                    <td className="py-3 px-4 text-center text-slate-700 dark:text-slate-300">{row.actualLow}</td>
                    <td className="py-3 px-4 text-center text-slate-700 dark:text-slate-300">{row.actualMedium}</td>
                    <td className="py-3 px-4 text-center text-slate-700 dark:text-slate-300">{row.actualHigh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Contributing Factors */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Top Contributing Factors</h2>
          <div className="space-y-4">
            {data.topContributingFactors.map((factor, idx) => (
              <div key={idx} className="border-b border-slate-200 dark:border-slate-700 last:border-b-0 pb-4 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{factor.factor}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Weight: {(factor.weight * 100).toFixed(1)}%
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      factor.impact === "High"
                        ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                        : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                    }`}
                  >
                    {factor.impact} Impact
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-700"
                    style={{ width: `${factor.weight * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Model Explanation */}
        <div className="bg-gradient-to-r from-blue-50 to-slate-50 dark:from-blue-950 dark:to-slate-950 border border-blue-200 dark:border-blue-800 rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">How The Model Works</h2>
          <p className="text-blue-900 dark:text-blue-100 text-sm leading-relaxed mb-4">
            Our quantum-inspired multi-class classifier analyzes patient data across multiple dimensions to predict
            breast cancer risk. The model combines traditional statistical methods with advanced machine learning to
            identify complex patterns that correlate with increased risk.
          </p>
          <p className="text-blue-900 dark:text-blue-100 text-sm leading-relaxed">
            The top contributing factors listed above represent the most significant predictors for this individual. A
            risk probability of <strong>{data.riskProbability}%</strong> indicates{" "}
            <strong>{data.riskLevel.toUpperCase()}</strong> risk. This assessment should be discussed with a qualified
            healthcare provider for personalized clinical recommendations.
          </p>
        </div>

        {/* Export Button */}
        <div className="flex justify-center py-4">
          <button
            onClick={handleExportReport}
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all shadow-md hover:shadow-lg"
          >
            <Download size={20} />
            Export Report
          </button>
        </div>

        {/* Back Button at Bottom */}
        <div className="flex justify-center py-4">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Results
          </button>
        </div>
      </div>
    </div>
  )
}
