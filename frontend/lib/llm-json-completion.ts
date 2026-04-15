/** Shared Gemini / Groq JSON text completion (used by scan consult and health chat). */

export const GROQ_CHAT_COMPLETIONS_URL = "https://api.groq.com/openai/v1/chat/completions"

/** Try another Gemini model on quota / wrong model / overload */
export const GEMINI_RETRY_HTTP = new Set([400, 403, 404, 429, 503])

export type LlmTextResult =
  | { ok: true; text: string; via: "gemini" | "groq"; model: string }
  | { ok: false; status: number; detail: string }

export function uniqueModelOrder(preferred: string, fallbacks: string[]): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const m of [preferred, ...fallbacks]) {
    const t = (m || "").trim()
    if (t && !seen.has(t)) {
      seen.add(t)
      out.push(t)
    }
  }
  return out
}

export async function callGeminiOnce(
  apiKey: string,
  model: string,
  system: string,
  user: string,
): Promise<{ ok: true; text: string } | { ok: false; status: number; detail: string }> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`
  const fullText = `${system}\n\n---\n\n${user}`

  const bodyWithJson = {
    contents: [{ role: "user", parts: [{ text: fullText }] }],
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 8192,
      responseMimeType: "application/json",
    },
  }

  let res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bodyWithJson),
  })

  if (!res.ok && res.status === 400) {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: fullText }] }],
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 8192,
        },
      }),
    })
  }

  let data: {
    candidates?: { content?: { parts?: { text?: string }[] } }[]
    error?: { message?: string; status?: string }
  }
  try {
    data = (await res.json()) as typeof data
  } catch {
    return { ok: false, status: res.status, detail: "Invalid response from Gemini" }
  }

  if (!res.ok) {
    const detail = data.error?.message ?? "Gemini request failed"
    console.error("Gemini API error:", model, res.status, detail.slice(0, 320))
    return { ok: false, status: res.status, detail: detail.slice(0, 400) }
  }

  const parts = data.candidates?.[0]?.content?.parts
  const text = parts?.map((p) => p.text ?? "").join("")?.trim() ?? ""
  if (!text) {
    return { ok: false, status: 502, detail: "Empty response from Gemini" }
  }
  return { ok: true, text }
}

export async function tryGeminiModels(
  apiKey: string,
  preferredModel: string,
  system: string,
  user: string,
  logPrefix: string,
  geminiFallbackModels: string[],
): Promise<LlmTextResult> {
  const models = uniqueModelOrder(preferredModel, geminiFallbackModels)

  let last: { ok: false; status: number; detail: string } = {
    ok: false,
    status: 502,
    detail: "No Gemini model attempted",
  }

  for (const model of models) {
    const r = await callGeminiOnce(apiKey, model, system, user)
    if (r.ok) return { ok: true, text: r.text, via: "gemini", model }
    last = r
    if (!GEMINI_RETRY_HTTP.has(r.status)) return { ...r, ok: false }
    console.warn(`${logPrefix} Gemini model "${model}" failed (${r.status}), trying next…`)
  }

  return { ok: false, status: last.status, detail: last.detail }
}

export async function callGroqOnce(
  apiKey: string,
  model: string,
  system: string,
  user: string,
): Promise<{ ok: true; text: string } | { ok: false; status: number; detail: string }> {
  const messages = [
    { role: "system" as const, content: system },
    { role: "user" as const, content: user },
  ]

  let res = await fetch(GROQ_CHAT_COMPLETIONS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      max_tokens: 4096,
      response_format: { type: "json_object" },
      messages,
    }),
  })

  if (res.status === 400) {
    res = await fetch(GROQ_CHAT_COMPLETIONS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.35,
        max_tokens: 4096,
        messages,
      }),
    })
  }

  if (!res.ok) {
    const errText = await res.text()
    console.error("Groq API error:", model, res.status, errText.slice(0, 400))
    return { ok: false, status: res.status, detail: errText.slice(0, 400) }
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[]
  }
  const content = data.choices?.[0]?.message?.content
  if (!content || typeof content !== "string") {
    return { ok: false, status: 502, detail: "Empty response from Groq" }
  }
  return { ok: true, text: content }
}

export async function tryGroqModels(
  apiKey: string,
  preferredModel: string,
  system: string,
  user: string,
  logPrefix: string,
  groqFallbackModels: string[],
): Promise<LlmTextResult> {
  const models = uniqueModelOrder(preferredModel, groqFallbackModels)

  let last: { ok: false; status: number; detail: string } = {
    ok: false,
    status: 502,
    detail: "No Groq model attempted",
  }

  for (const model of models) {
    const r = await callGroqOnce(apiKey, model, system, user)
    if (r.ok) return { ok: true, text: r.text, via: "groq", model }
    last = r
    if (r.status === 401) return { ok: false, status: r.status, detail: r.detail }
    console.warn(`${logPrefix} Groq model "${model}" failed (${r.status}), trying next…`)
  }

  return { ok: false, status: last.status, detail: last.detail }
}
