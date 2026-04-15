import { z } from "zod"

export const medicalReportConsultRequestSchema = z.object({
  riskLevel: z.enum(["low", "medium", "high"]),
  riskPercentage: z.number(),
  cancerType: z.string(),
  agentAnalysis: z.object({
    dataAnalysis: z.string(),
    prediction: z.string(),
    recommendation: z.string(),
  }),
})

export type MedicalReportConsultRequest = z.infer<typeof medicalReportConsultRequestSchema>

/** sessionStorage: set after successful risk-assessment AI consult so specialist CTA can show. */
export const RISK_CONSULT_DONE_STORAGE_KEY = "riskAssessmentConsultDone"
