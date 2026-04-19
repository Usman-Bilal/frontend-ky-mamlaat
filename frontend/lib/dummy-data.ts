// Dummy data for consistent data across all pages
export const dummyAnalysisData = {
  totalRecords: 2847,
  dataQualityScore: 94.2,
  keyRiskFactor: "Low number of pregnancies",
  confidenceLevel: 87.5,
  findings: [
    "Identified 1 significant risk factors: low number of pregnancies (nulliparity increases risk by 30%)",
    "Age range 45-55 shows 34% higher risk profile compared to younger cohorts",
    "Family history of breast cancer increases risk by 2.8x (1st degree relatives)",
    "BMI > 30 correlates with 1.5x increased risk due to hormonal changes",
    "Hormone therapy users show 1.3x elevated risk after 5+ years of continuous use",
    "Regular alcohol consumption (>3 drinks/week) associated with 20% risk increase",
  ],
  featureImportance: [
    { feature: "Age", importance: 28.5 },
    { feature: "Family History", importance: 22.3 },
    { feature: "Number of Pregnancies", importance: 18.7 },
    { feature: "BMI", importance: 15.2 },
    { feature: "Hormone Therapy", importance: 9.8 },
    { feature: "Smoking Status", importance: 5.5 },
  ],
  ageDistribution: [
    { age: "20-30", count: 142 },
    { age: "30-40", count: 385 },
    { age: "40-50", count: 621 },
    { age: "50-60", count: 892 },
    { age: "60-70", count: 564 },
    { age: "70+", count: 243 },
  ],
  bmiRiskData: [
    { bmi: 18, risk: 8 },
    { bmi: 20, risk: 9 },
    { bmi: 22, risk: 11 },
    { bmi: 24, risk: 13 },
    { bmi: 26, risk: 16 },
    { bmi: 28, risk: 22 },
    { bmi: 30, risk: 28 },
    { bmi: 32, risk: 35 },
    { bmi: 35, risk: 45 },
  ],
  familyHistoryCounts: [
    { category: "No History", count: 1847 },
    { category: "1 Relative", count: 647 },
    { category: "2+ Relatives", count: 353 },
  ],
}

export const dummyPredictionData = {
  riskLevel: "high",
  riskProbability: 68.3,
  riskTrend: [
    { month: "Jan", risk: 35 },
    { month: "Feb", risk: 38 },
    { month: "Mar", risk: 42 },
    { month: "Apr", risk: 45 },
    { month: "May", risk: 52 },
    { month: "Jun", risk: 58 },
    { month: "Jul", risk: 63 },
    { month: "Aug", risk: 68.3 },
  ],
  probabilityBreakdown: [
    { level: "Low (0-30%)", percentage: 12 },
    { level: "Medium (30-60%)", percentage: 25 },
    { level: "High (60-100%)", percentage: 63 },
  ],
  confusionMatrix: [
    { predicted: "Low", actualLow: 234, actualMedium: 18, actualHigh: 5 },
    { predicted: "Medium", actualLow: 28, actualMedium: 156, actualHigh: 24 },
    { predicted: "High", actualLow: 8, actualMedium: 26, actualHigh: 198 },
  ],
  topContributingFactors: [
    { factor: "Age (52 years)", weight: 0.28, impact: "High" },
    { factor: "Family History", weight: 0.22, impact: "High" },
    { factor: "Number of Pregnancies (1)", weight: 0.19, impact: "High" },
    { factor: "BMI (32.5)", weight: 0.18, impact: "Medium" },
    { factor: "Hormone Therapy (10 years)", weight: 0.13, impact: "Medium" },
  ],
}
