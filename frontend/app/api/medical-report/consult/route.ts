import { NextResponse } from "next/server"
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_GROQ_MODEL,
  getAllConsultProviders,
} from "@/lib/consult-llm-env"
import { tryGeminiModels, tryGroqModels, type LlmTextResult } from "@/lib/llm-json-completion"
import { medicalReportConsultRequestSchema } from "@/lib/medical-report-consult"
import type { ConsultationReport } from "@/lib/scan-consultation"
import { parseConsultationJson } from "@/lib/scan-consultation"

export const runtime = "nodejs"

const LOG_PREFIX = "[medical-report/consult]"

const GEMINI_FALLBACK_MODELS = [
  DEFAULT_GEMINI_MODEL,
  "gemini-1.5-flash-8b",
  "gemini-2.0-flash-lite-preview-02-05",
  "gemini-2.0-flash",
]

const GROQ_FALLBACK_MODELS = ["llama-3.1-8b-instant", DEFAULT_GROQ_MODEL]

const systemPrompt = `This is a UNIVERSITY / COURSEWORK DEMO only—not a product for real patient care. The user has received output from a DEMO multi-agent "breast cancer risk assessment" pipeline (form-based factors + toy quantum-inspired classifier). You are reviewing that output with a trainee.

ROLE: Answer as a confident breast specialist / risk counselor tone—clear, decisive, educational. Interpret the supplied risk tier, percentage, and agent text; do not invent new numeric risks beyond what is given.

CRITICAL STYLE RULES:
- Do NOT pad with repeated "this is not medical advice" / "see a doctor" every paragraph. At most one short caveat, ONLY inside "limitations".
- "whatTheModelFound" should explain what the demo pipeline claimed (data summary + risk tier + headline recommendation line)—plain language, not repeating the same sentence twice.

OUTPUT: a single JSON object only (no markdown outside JSON) with exactly these keys (same schema as imaging consult UI):
- "headline": short title (max 12 words)
- "executiveSummary": 2–4 sentences on the assessed risk tier and what it implies in this demo
- "whatTheModelFound": what the multi-agent assessment reported (factors, tier, key numbers)
- "cancerAndRiskContext": how to think about this risk level in population terms (still demo framing)
- "howConcerning": low/moderate/high style read tied to the tier
- "recommendedNextSteps": array of 4–7 sensible next steps (screening, follow-up, discussion points)—written clinically, not generic "talk to your doctor" filler
- "dietLifestyleGeneral": brief practical points
- "emotionalSupport": brief steadying tone
- "whenToSeekUrgentCare": one JSON STRING only (use \\n for bullets if needed). NOT a JSON array
- "limitations": ONE short sentence: this is an academic demo on synthetic/rule-based assessment, not a validated clinical risk model

Tone: confident, concise, clinically literate.`

export async function POST(request: Request) {
  const providers = getAllConsultProviders()
  if (!providers.gemini && !providers.groq) {
    return NextResponse.json(
      {
        error:
          "AI consultation is not configured. Add GEMINI_API_KEY and/or GROQ_API_KEY to frontend/.env, then restart the dev server.",
      },
      { status: 503 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const parsed = medicalReportConsultRequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid risk assessment payload" }, { status: 400 })
  }

  const r = parsed.data
  const userContent = `Risk assessment output for educational consultation (demo):

Risk level (tier): ${r.riskLevel}
Risk percentage (model): ${r.riskPercentage.toFixed(1)}%
Predicted / illustrative cancer type label (demo): ${r.cancerType}

Agent 1 (data analysis narrative):
${r.agentAnalysis.dataAnalysis}

Agent 2 (prediction narrative):
${r.agentAnalysis.prediction}

Agent 3 (headline recommendation line):
${r.agentAnalysis.recommendation}

Produce the JSON object as specified.`

  let raw: LlmTextResult | null = null

  try {
    if (providers.gemini) {
      raw = await tryGeminiModels(
        providers.gemini.apiKey,
        providers.gemini.model,
        systemPrompt,
        userContent,
        LOG_PREFIX,
        GEMINI_FALLBACK_MODELS,
      )
    }

    if ((!raw || !raw.ok) && providers.groq) {
      if (providers.gemini) {
        console.warn(
          `${LOG_PREFIX} Falling back to Groq after Gemini failure:`,
          raw && !raw.ok ? raw.detail.slice(0, 120) : "",
        )
      }
      raw = await tryGroqModels(
        providers.groq.apiKey,
        providers.groq.model,
        systemPrompt,
        userContent,
        LOG_PREFIX,
        GROQ_FALLBACK_MODELS,
      )
    }

    if (!raw || !raw.ok) {
      return NextResponse.json(
        {
          error:
            "Consultation LLM failed. If you see Gemini 429 / quota: set GEMINI_MODEL=gemini-1.5-flash in .env, or ensure GROQ_API_KEY is valid.",
          detail: raw?.detail ?? "Unknown error",
        },
        { status: 502 },
      )
    }

    let report: ConsultationReport
    try {
      report = parseConsultationJson(raw.text)
    } catch (e) {
      console.error(`${LOG_PREFIX} JSON parse failed:`, e, raw.text.slice(0, 400))
      return NextResponse.json({ error: "Could not parse AI consultation. Try again." }, { status: 502 })
    }

    return NextResponse.json({
      report,
      meta: { provider: raw.via, model: raw.model },
    })
  } catch (e) {
    console.error(`${LOG_PREFIX} error:`, e)
    return NextResponse.json({ error: "Network error calling consultation service." }, { status: 503 })
  }
}
