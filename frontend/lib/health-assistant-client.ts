export type HealthChatApiMessage = { role: "user" | "assistant"; content: string }

export type HealthAssistantApiResponse = {
  reply: string
  scope: "in_domain" | "out_of_domain"
  meta?: { provider: string; model: string }
}

export async function postHealthAssistant(
  messages: HealthChatApiMessage[],
): Promise<HealthAssistantApiResponse> {
  const res = await fetch("/api/chat/health-assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  })

  let data: Record<string, unknown> = {}
  try {
    data = (await res.json()) as Record<string, unknown>
  } catch {
    /* empty */
  }

  if (!res.ok) {
    const err =
      typeof data.error === "string"
        ? data.error
        : `Request failed (${res.status})`
    throw new Error(err)
  }

  const reply = typeof data.reply === "string" ? data.reply : ""
  const scope = data.scope === "out_of_domain" ? "out_of_domain" : "in_domain"
  const meta = data.meta as HealthAssistantApiResponse["meta"]

  if (!reply) {
    throw new Error("Empty assistant response")
  }

  return { reply, scope, meta }
}
