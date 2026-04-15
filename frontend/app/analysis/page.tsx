"use client"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { ArrowLeft, BarChart3, Zap, TrendingUp, AlertCircle, Activity } from "lucide-react"
import {
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { dummyAnalysisData } from "@/lib/dummy-data"

export default function AnalysisPage() {
  const router = useRouter()
  const data = dummyAnalysisData

  const handleBack = () => {
    router.push("/results")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium hover:underline transition-colors text-sm md:text-base"
        >
          <ArrowLeft size={18} />
          Back to Results
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-8 space-y-6 md:space-y-8 pb-24">
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Activity className="text-blue-600" size={32} />
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                  Detailed Data Analysis
                </h1>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg">
                Comprehensive AI-powered breakdown of patient data with advanced statistical insights and clinical
                correlations
              </p>
            </div>
            <AlertCircle className="text-amber-500 flex-shrink-0 hidden md:block" size={40} />
          </div>
          <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-950/50 border-l-4 border-amber-500 rounded-lg flex items-start gap-3">
            <AlertCircle className="text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" size={20} />
            <div>
              <p className="text-sm md:text-base text-amber-900 dark:text-amber-200 font-medium mb-1">
                Critical Risk Factor Identified
              </p>
              <p className="text-xs md:text-sm text-amber-800 dark:text-amber-300">
                <strong>Low number of pregnancies (nulliparity)</strong> - This is a significant clinical indicator that
                requires immediate medical consultation. Studies show nulliparity increases breast cancer risk by
                approximately 30% compared to women with full-term pregnancies.
              </p>
            </div>
          </div>
        </div>

        {/* Summary Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Records", value: data.totalRecords, icon: "📊", color: "blue" },
            { label: "Data Quality Score", value: `${data.dataQualityScore}%`, icon: "✓", color: "green" },
            { label: "Confidence Level", value: `${data.confidenceLevel}%`, icon: "📈", color: "purple" },
            { label: "Risk Factor", value: data.keyRiskFactor, icon: "⚠️", color: "amber" },
          ].map((card, idx) => (
            <div
              key={idx}
              className={`bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6 hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start justify-between mb-2">
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">{card.label}</p>
                <span className="text-2xl">{card.icon}</span>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{card.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-white">
            <Zap size={24} className="md:w-7 md:h-7 text-amber-500" />
            Key Clinical Findings
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {data.findings.map((finding, idx) => (
              <div
                key={idx}
                className="flex gap-3 p-4 bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-700 dark:to-slate-700 rounded-lg border border-slate-200 dark:border-slate-600 hover:shadow-md transition-shadow"
              >
                <span className="text-amber-500 font-bold text-lg flex-shrink-0">✓</span>
                <span className="text-sm md:text-base text-slate-700 dark:text-slate-200">{finding}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Importance */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-white">
            <BarChart3 size={28} className="text-blue-500" />
            Feature Importance Ranking
          </h2>
          <div className="space-y-4">
            {data.featureImportance.map((item, idx) => (
              <div key={idx} className="border-b border-slate-200 dark:border-slate-700 pb-4 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-900 dark:text-white">{item.feature}</span>
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                    {item.importance.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      item.importance > 20 ? "bg-red-500" : item.importance > 10 ? "bg-amber-500" : "bg-blue-500"
                    }`}
                    style={{ width: `${item.importance}%` }}
                  />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                  Impact Level:{" "}
                  <strong>{item.importance > 20 ? "High" : item.importance > 10 ? "Medium" : "Low"}</strong>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white">
              Age Distribution Analysis
            </h3>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-4">
              Risk increases significantly in the 50-60 age group
            </p>
            <ResponsiveContainer width="100%" height={280} className="md:h-[300px]">
              <BarChart data={data.ageDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                <XAxis dataKey="age" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255,255,255,0.95)",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Patient Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white">
              BMI vs Risk Score Correlation
            </h3>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-4">
              Higher BMI shows positive correlation with elevated risk
            </p>
            <ResponsiveContainer width="100%" height={280} className="md:h-[300px]">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                <XAxis
                  dataKey="bmi"
                  type="number"
                  label={{ value: "BMI", position: "insideBottomRight", offset: -5, fontSize: 12 }}
                  tick={{ fontSize: 11 }}
                />
                <YAxis
                  label={{ value: "Risk Score", angle: -90, position: "insideLeft", fontSize: 12 }}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255,255,255,0.95)",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                  }}
                />
                <Scatter name="Risk Score" data={data.bmiRiskData} fill="#8b5cf6" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Family History */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 md:p-8">
          <h3 className="text-xl md:text-2xl font-bold mb-6 text-slate-900 dark:text-white">
            Family History Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.familyHistoryCounts}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950 dark:via-purple-950 dark:to-pink-950 border border-blue-200 dark:border-blue-800 rounded-xl p-6 md:p-8 shadow-lg">
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100 flex items-center gap-2">
            <TrendingUp size={24} />
            Clinical Insights & Medical Interpretation
          </h2>
          <div className="space-y-4 text-sm md:text-base text-blue-900 dark:text-blue-100">
            <p className="leading-relaxed">
              This comprehensive analysis reveals critical patterns in the patient population data analyzed by our
              quantum-inspired AI system. The most significant finding is the identification of{" "}
              <strong>low number of pregnancies (nulliparity)</strong> as a major risk factor that substantially affects
              overall risk stratification and requires immediate clinical attention.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-lg border border-blue-200 dark:border-blue-700 hover:shadow-md transition-shadow">
                <p className="font-semibold mb-2 text-sm md:text-base">📊 Age Factor Impact</p>
                <p className="text-xs md:text-sm">
                  Patients in the 50-60 age range demonstrate 34% higher risk profiles compared to younger demographics.
                  Screening recommendations should be prioritized for this cohort.
                </p>
              </div>
              <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-lg border border-purple-200 dark:border-purple-700 hover:shadow-md transition-shadow">
                <p className="font-semibold mb-2 text-sm md:text-base">📈 BMI Correlation</p>
                <p className="text-xs md:text-sm">
                  Clear positive correlation exists between BMI and risk. Patients with BMI above 30 show 1.5x elevated
                  risk due to estrogen production in adipose tissue.
                </p>
              </div>
              <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-lg border border-pink-200 dark:border-pink-700 hover:shadow-md transition-shadow">
                <p className="font-semibold mb-2 text-sm md:text-base">✓ Model Reliability</p>
                <p className="text-xs md:text-sm">
                  94.2% data quality score and 87.5% confidence level ensure robust clinical decision support and
                  reliable risk assessment.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center py-4">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl text-sm md:text-base"
          >
            <ArrowLeft size={20} />
            Back to Results
          </button>
        </div>
      </div>
    </div>
  )
}
