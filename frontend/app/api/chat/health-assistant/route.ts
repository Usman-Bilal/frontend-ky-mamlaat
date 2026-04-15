import { NextResponse } from "next/server"
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_GROQ_MODEL,
  getAllConsultProviders,
} from "@/lib/consult-llm-env"
import {
  HEALTH_ASSISTANT_SYSTEM_PROMPT,
  healthChatRequestSchema,
  parseHealthAssistantJson,
  serializeHealthChatTranscript,
} from "@/lib/health-assistant-chat"
import { tryGeminiModels, tryGroqModels, type LlmTextResult } from "@/lib/llm-json-completion"

export const runtime = "nodejs"

const GEMINI_FALLBACK_MODELS = [
  DEFAULT_GEMINI_MODEL,
  "gemini-1.5-flash-8b",
  "gemini-2.0-flash-lite-preview-02-05",
  "gemini-2.0-flash",
]

const GROQ_FALLBACK_MODELS = ["llama-3.1-8b-instant", DEFAULT_GROQ_MODEL]

const LOG_PREFIX = "[chat/health-assistant]"

export async function POST(request: Request) {
  const providers = getAllConsultProviders()
  if (!providers.gemini && !providers.groq) {
    return NextResponse.json(
      {
        error:
          "The health assistant is not configured. Add GEMINI_API_KEY and/or GROQ_API_KEY to frontend/.env, then restart the dev server.",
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

  const parsed = healthChatRequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid messages payload" }, { status: 400 })
  }

  const { messages } = parsed.data
  if (messages[messages.length - 1]?.role !== "user") {
    return NextResponse.json({ error: "Last message must be from the user" }, { status: 400 })
  }

  const transcript = serializeHealthChatTranscript(messages)
  const userContent = `Conversation transcript:\n\n${transcript}\n\nRespond with the JSON object only, as specified in your instructions.`

  let raw: LlmTextResult | null = null

  try {
    if (providers.gemini) {
      raw = await tryGeminiModels(
        providers.gemini.apiKey,
        providers.gemini.model,
        HEALTH_ASSISTANT_SYSTEM_PROMPT,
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
        HEALTH_ASSISTANT_SYSTEM_PROMPT,
        userContent,
        LOG_PREFIX,
        GROQ_FALLBACK_MODELS,
      )
    }

    if (!raw || !raw.ok) {
      return NextResponse.json(
        {
          error:
            "Assistant request failed. If you see quota errors, set GEMINI_MODEL=gemini-1.5-flash or check GROQ_API_KEY.",
          detail: raw?.detail ?? "Unknown error",
        },
        { status: 502 },
      )
    }

    let scope: "in_domain" | "out_of_domain"
    let reply: string
    try {
      const j = parseHealthAssistantJson(raw.text)
      scope = j.scope
      reply = j.reply.trim()
    } catch (e) {
      console.error(`${LOG_PREFIX} JSON parse failed:`, e, raw.text.slice(0, 400))
      return NextResponse.json({ error: "Could not parse assistant response. Try again." }, { status: 502 })
    }

    return NextResponse.json({
      reply,
      scope,
      meta: { provider: raw.via, model: raw.model },
    })
  } catch (e) {
    console.error(`${LOG_PREFIX} error:`, e)
    return NextResponse.json({ error: "Network error calling assistant." }, { status: 503 })
  }
}
