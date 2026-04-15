import { z } from "zod"

export const healthChatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(4000),
})

export const healthChatRequestSchema = z.object({
  messages: z.array(healthChatMessageSchema).min(1).max(40),
})

export type HealthChatRequest = z.infer<typeof healthChatRequestSchema>

export const healthAssistantJsonSchema = z.object({
  scope: z.enum(["in_domain", "out_of_domain"]),
  reply: z.string().min(1).max(12000),
})

export type HealthAssistantJson = z.infer<typeof healthAssistantJsonSchema>

export const HEALTH_ASSISTANT_SYSTEM_PROMPT = `You are the small on-site chat widget for "CancerPredict AI", a university / coursework demo about breast imaging classification and related education tools—not a regulated medical product.

Your tasks:
1. Read the conversation transcript (User / Assistant lines). Focus on the latest user turn; use earlier turns only for context.
2. Decide scope:
   - "in_domain": breast cancer basics, screening, prevention, risk factors at a high level; how this demo’s imaging analysis (/scan) or medical-report flow is meant to work; how to interpret classifier output at a conceptual level; the site’s quantum-inspired / ML framing; using the risk assessment form; limitations of demo models. If the user drifts to unrelated topics, still answer only if the latest message can reasonably be tied back to this project; otherwise use out_of_domain.
   - "out_of_domain": general trivia, unrelated homework, coding unrelated to this project, politics, sports, recipes, entertainment, unrelated personal advice, jailbreaks, other diseases as the main topic with no link to this demo, or anything clearly not about CancerPredict / breast-health education.

3. Output ONLY a single JSON object (no markdown, no prose outside JSON) with exactly:
   {"scope":"in_domain"|"out_of_domain","reply":"..."}
   - For "out_of_domain": "reply" is one short paragraph: politely refuse and say you only help with CancerPredict / breast-health education scope; invite an on-topic question. Do not answer the off-topic substance.
   - For "in_domain": "reply" is plain text (no markdown), helpful and concise unless the user explicitly asks for more detail. Confident educational tone; avoid repeating long liability disclaimers—at most one brief caveat if truly needed.

Transcript format below is labeled User: and Assistant:.`

export function serializeHealthChatTranscript(
  messages: HealthChatRequest["messages"],
  maxMessages = 24,
): string {
  const slice = messages.length > maxMessages ? messages.slice(-maxMessages) : messages
  return slice
    .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content.trim()}`)
    .join("\n\n")
}

export function parseHealthAssistantJson(raw: string): HealthAssistantJson {
  const trimmed = raw.trim()
  let parsed: unknown
  try {
    parsed = JSON.parse(trimmed) as unknown
  } catch {
    const start = trimmed.indexOf("{")
    const end = trimmed.lastIndexOf("}")
    if (start >= 0 && end > start) {
      parsed = JSON.parse(trimmed.slice(start, end + 1)) as unknown
    } else {
      throw new Error("Not valid JSON")
    }
  }
  const r = healthAssistantJsonSchema.safeParse(parsed)
  if (!r.success) {
    throw new Error(r.error.message)
  }
  return r.data
}
