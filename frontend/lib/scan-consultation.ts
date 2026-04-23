import { z } from "zod"

/** Payload sent from the client (mirrors ScanResult fields we need). */
export const scanConsultRequestSchema = z.object({
  class_label: z.string(),
  category: z.string(),
  confidence: z.number(),
  /** When false or when confidence is below the gate, consult is rejected. */
  imaging_validated: z.boolean().optional(),
  probabilities: z.array(
    z.object({
      class: z.string(),
      label: z.string(),
      probability: z.number(),
    }),
  ),
  mock_mode: z.boolean().optional(),
})

export type ScanConsultRequest = z.infer<typeof scanConsultRequestSchema>

/** LLMs sometimes return a string OR an array of bullets for the same field. */
const asText = z.preprocess((val) => {
  if (Array.isArray(val)) {
    return val
      .map((x) => String(x).trim())
      .filter(Boolean)
      .join("\n")
  }
  if (val == null || val === undefined) return ""
  return String(val).trim()
}, z.string())

const asSteps = z.preprocess((val) => {
  if (Array.isArray(val)) {
    return val
      .flatMap((x) => String(x).split(/\n/))
      .map((s) => s.replace(/^[-•*\d.)]+\s*/, "").trim())
      .filter(Boolean)
  }
  if (typeof val === "string") {
    return val
      .split(/\n/)
      .map((s) => s.replace(/^[-•*\d.)]+\s*/, "").trim())
      .filter(Boolean)
  }
  return []
}, z.array(z.string()))

/** Structured LLM output for scan consultation UI. */
export const consultationReportSchema = z.object({
  headline: asText,
  executiveSummary: asText,
  whatTheModelFound: asText,
  cancerAndRiskContext: asText,
  howConcerning: asText,
  recommendedNextSteps: asSteps,
  dietLifestyleGeneral: asText,
  emotionalSupport: asText,
  whenToSeekUrgentCare: asText,
  limitations: asText,
})

export type ConsultationReport = z.infer<typeof consultationReportSchema>

export function parseConsultationJson(raw: string): ConsultationReport {
  const trimmed = raw.trim()
  const codeBlock = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/)
  const jsonStr = codeBlock ? codeBlock[1].trim() : trimmed
  const start = jsonStr.indexOf("{")
  const end = jsonStr.lastIndexOf("}")
  const slice =
    start >= 0 && end > start ? jsonStr.slice(start, end + 1) : jsonStr
  const parsed = JSON.parse(slice) as unknown
  return consultationReportSchema.parse(parsed)
}
