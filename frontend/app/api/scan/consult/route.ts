import { NextResponse } from "next/server"
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_GROQ_MODEL,
  getAllConsultProviders,
} from "@/lib/consult-llm-env"
import { tryGeminiModels, tryGroqModels, type LlmTextResult } from "@/lib/llm-json-completion"
import type { ConsultationReport } from "@/lib/scan-consultation"
import {
  parseConsultationJson,
  scanConsultRequestSchema,
} from "@/lib/scan-consultation"
import { IMAGING_CONFIDENCE_THRESHOLD_PCT, normalizeImagingValidation } from "@/lib/scan-imaging-gate"

export const runtime = "nodejs"

const LOG_PREFIX = "[scan/consult]"

const GEMINI_FALLBACK_MODELS = [
  DEFAULT_GEMINI_MODEL,
  "gemini-1.5-flash-8b",
  "gemini-2.0-flash-lite-preview-02-05",
  "gemini-2.0-flash",
]

const GROQ_FALLBACK_MODELS = ["llama-3.1-8b-instant", DEFAULT_GROQ_MODEL]

const systemPrompt = `This is a UNIVERSITY / COURSEWORK DEMO only—not a product for real patient care. The user is practicing interpretation of a breast-tissue IMAGE CLASSIFIER (8 classes).

ROLE: Answer as a confident, experienced breast specialist who is reviewing THIS classifier output with a colleague or trainee. Give a clear opinion, impression, differential when probabilities warrant it, and sensible next steps. Sound authoritative and decisive.

CRITICAL STYLE RULES (professor feedback):
- Do NOT pad the response with repeated warnings that "this is only ML", "not a substitute for a radiology/pathology report", "contact a licensed healthcare provider", "definitive diagnosis requires…", etc. Say that kind of thing AT MOST ONCE, and ONLY inside the "limitations" field (one short sentence is enough).
- Do NOT end every paragraph or section with "see a doctor" / "clinical correlation needed" boilerplate. Other fields should read like a confident attending, not a liability disclaimer.
- You MAY still avoid prescribing specific drug names and doses (keep to classes of management if needed).

OUTPUT: a single JSON object only (no markdown outside JSON) with exactly these keys:
- "headline": short title (max 12 words), decisive clinical tone
- "executiveSummary": 2–4 sentences—firm impression from the top class, confidence, and runner-ups only where probabilities matter
- "whatTheModelFound": plain-language explanation of the top class + confidence + meaningful alternates (brief)
- "cancerAndRiskContext": direct benign vs malignant read from the numbers; if benign dominates, say so confidently; if malignant classes have non-trivial probability, explain proportionately without hedging every sentence
- "howConcerning": clear low/moderate/high style assessment tied to the probabilities
- "recommendedNextSteps": array of 4–7 concrete clinical-style next steps (imaging, surveillance, biopsy consideration, staging workup language as appropriate)—written as the specialist would chart them, not as generic "talk to your doctor" filler
- "dietLifestyleGeneral": brief, practical wellness points only (no lecture on seeking care)
- "emotionalSupport": brief, steadying tone—no repeated referrals to outside care
- "whenToSeekUrgentCare": one JSON STRING only (you may use \\n inside it for a bullet list). Do NOT use a JSON array here—models often break parsing if this field is an array
- "limitations": exactly ONE short sentence stating this is an academic AI exercise on classifier output only—do not repeat this theme anywhere else

Tone: confident, concise, clinically literate.`

export async function POST(request: Request) {
  const providers = getAllConsultProviders()
  if (!providers.gemini && !providers.groq) {
    return NextResponse.json(
      {
        error:
          "AI consultation is not configured. Add GEMINI_API_KEY (Google AI Studio) and/or GROQ_API_KEY to frontend/.env, then restart the dev server.",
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

  const parsedReq = scanConsultRequestSchema.safeParse(body)
  if (!parsedReq.success) {
    return NextResponse.json({ error: "Invalid scan summary payload" }, { status: 400 })
  }

  const scan = parsedReq.data
  if (!normalizeImagingValidation({ confidence: scan.confidence, imaging_validated: scan.imaging_validated })) {
    return NextResponse.json(
      {
        error: `Imaging was not validated for this consultation. Model confidence must be at least ${IMAGING_CONFIDENCE_THRESHOLD_PCT}% (e.g. upload a clear mammogram or higher-resolution medical image in a supported format).`,
      },
      { status: 400 },
    )
  }

  const probLines = scan.probabilities
    .map((p) => `${p.label}: ${p.probability}%`)
    .join("\n")

  const userContent = `Classifier output for educational consultation:

Predicted class label: ${scan.class_label}
High-level category: ${scan.category}
Model confidence: ${scan.confidence}%
Demo / mock mode: ${scan.mock_mode ? "yes (simulated)" : "no"}

All class probabilities (%):
${probLines}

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
            "Consultation LLM failed. If you see Gemini 429 / quota: set GEMINI_MODEL=gemini-1.5-flash in .env, or enable billing in Google AI Studio, or ensure GROQ_API_KEY is valid.",
          detail: raw?.detail ?? "Unknown error",
        },
        { status: 502 },
      )
    }

    let report: ConsultationReport
    try {
      report = parseConsultationJson(raw.text)
    } catch (e) {
      console.error("Consult JSON parse failed:", e, raw.text.slice(0, 400))
      return NextResponse.json(
        { error: "Could not parse AI consultation. Try again." },
        { status: 502 },
      )
    }

    return NextResponse.json({
      report,
      meta: {
        provider: raw.via,
        model: raw.model,
      },
    })
  } catch (e) {
    console.error("Consult route error:", e)
    return NextResponse.json(
      { error: "Network error calling consultation service." },
      { status: 503 },
    )
  }
}
