"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Send, Bot, Sparkles, Stethoscope, Gauge, ShieldAlert } from "lucide-react"
import { postHealthAssistant, type HealthChatApiMessage } from "@/lib/health-assistant-client"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
  scope?: "in_domain" | "out_of_domain"
  isError?: boolean
}

const QUICK_PROMPTS = [
  {
    label: "Risk factors",
    prompt: "What are the main risk factors for breast cancer?",
    icon: Stethoscope,
    chip: "border-teal-200/80 bg-teal-50/90 text-teal-900 hover:bg-teal-100 dark:border-teal-800/60 dark:bg-teal-950/40 dark:text-teal-100 dark:hover:bg-teal-900/50",
  },
  {
    label: "Imaging analysis",
    prompt: "How does the imaging analysis classifier on this site work at a high level?",
    icon: Gauge,
    chip: "border-cyan-200/80 bg-cyan-50/90 text-cyan-950 hover:bg-cyan-100 dark:border-cyan-800/50 dark:bg-cyan-950/35 dark:text-cyan-100 dark:hover:bg-cyan-900/45",
  },
  {
    label: "High risk",
    prompt: "What should I do if the risk assessment suggests high risk?",
    icon: ShieldAlert,
    chip: "border-rose-200/80 bg-rose-50/90 text-rose-950 hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/35 dark:text-rose-100 dark:hover:bg-rose-900/45",
  },
] as const

export function ChatbotPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "Hello — I’m your CancerPredict assistant. Ask about breast health basics, screening, how imaging analysis or the risk tools work, or anything else within this project’s scope.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return

    const userMessage: Message = {
      id: crypto.randomUUID(),
      type: "user",
      content: text,
      timestamp: new Date(),
    }

    const apiThread: HealthChatApiMessage[] = [
      ...messages.map((m) => ({
        role: (m.type === "user" ? "user" : "assistant") as "user" | "assistant",
        content: m.content,
      })),
      { role: "user", content: text },
    ]

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const { reply, scope } = await postHealthAssistant(apiThread)
      const botResponse: Message = {
        id: crypto.randomUUID(),
        type: "bot",
        content: reply,
        timestamp: new Date(),
        scope,
      }
      setMessages((prev) => [...prev, botResponse])
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong. Please try again in a moment."
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "bot",
          content: msg,
          timestamp: new Date(),
          isError: true,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-full max-h-screen flex-col overflow-hidden rounded-3xl border border-border/70 bg-card/95 text-card-foreground shadow-xl ring-1 ring-black/[0.04] backdrop-blur-sm dark:bg-card/90 dark:ring-white/[0.06] lg:max-h-[600px]">
      <div
        className={cn(
          "health-assistant-header-shimmer relative shrink-0 px-4 py-3.5 text-primary-foreground",
          "bg-gradient-to-br from-primary via-teal-600 to-cyan-700 dark:from-primary dark:via-teal-500 dark:to-cyan-600",
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.35'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          aria-hidden
        />
        <div className="relative flex items-center gap-3">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-2 ring-white/25">
            <Bot className="h-5 w-5" />
            <Sparkles className="absolute -right-1 -top-1 h-3 w-3 text-amber-200" aria-hidden />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight md:text-base">Health assistant</h3>
            <p className="text-[11px] font-medium opacity-95 md:text-xs">Project topics · live responses</p>
          </div>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col bg-gradient-to-b from-muted/35 via-background to-muted/25 dark:from-muted/15 dark:via-background dark:to-muted/10">
        <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-3 md:space-y-4 md:p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "health-assistant-msg-in flex gap-2.5 md:gap-3",
                msg.type === "user" ? "justify-end" : "justify-start",
              )}
            >
              {msg.type === "bot" && (
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-teal-600 text-primary-foreground shadow-md ring-2 ring-primary/20">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[min(100%,18rem)] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm md:text-sm",
                  msg.type === "user" &&
                    "rounded-br-md bg-gradient-to-br from-primary to-teal-600 text-primary-foreground ring-1 ring-primary/20",
                  msg.type === "bot" &&
                    "rounded-bl-md border border-border/60 bg-background/90 backdrop-blur-sm dark:bg-muted/35",
                  msg.type === "bot" &&
                    msg.scope === "out_of_domain" &&
                    "border-amber-200/90 bg-amber-50/85 dark:border-amber-900/50 dark:bg-amber-950/30",
                  msg.type === "bot" && msg.isError && "border-destructive/35 bg-destructive/5 dark:bg-destructive/10",
                )}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start gap-2.5 md:gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-teal-600 text-primary-foreground shadow-md">
                <Bot className="h-4 w-4 motion-safe:animate-pulse" />
              </div>
              <div className="flex items-center gap-3 rounded-2xl rounded-bl-md border border-border/60 bg-background/90 px-4 py-3 dark:bg-muted/35">
                <div className="flex gap-1.5">
                  {[0, 160, 320].map((d) => (
                    <span
                      key={d}
                      className="h-2 w-2 rounded-full bg-primary/50 motion-safe:animate-bounce dark:bg-primary/55"
                      style={{ animationDelay: `${d}ms` }}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-muted-foreground">Thinking…</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} className="h-px shrink-0" />
        </div>
      </div>

      <div className="shrink-0 border-t border-border/60 bg-card/90 px-3 py-2 backdrop-blur-sm dark:bg-card/80 md:px-4">
        <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
          Suggestions
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map(({ label, prompt, icon: Icon, chip }) => (
            <button
              key={label}
              type="button"
              disabled={loading}
              onClick={() => setInput(prompt)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-sm transition",
                "hover:-translate-y-0.5 hover:shadow disabled:pointer-events-none disabled:opacity-50",
                chip,
              )}
            >
              <Icon className="h-3 w-3 opacity-80" aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSendMessage}
        className="shrink-0 border-t border-border/60 bg-card p-3 dark:bg-card/90 md:p-4"
      >
        <div className="flex gap-2 rounded-2xl border border-border/80 bg-muted/30 p-1.5 pl-3 shadow-inner dark:bg-muted/20">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about this project…"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm focus:outline-none disabled:opacity-50"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition",
              "bg-gradient-to-br from-primary to-teal-600 text-primary-foreground shadow-md",
              "hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40",
            )}
            aria-label="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          Informational only — not medical advice.
        </p>
      </form>
    </div>
  )
}
