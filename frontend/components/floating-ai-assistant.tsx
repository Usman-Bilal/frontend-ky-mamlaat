"use client"

import { useState, useEffect, useRef } from "react"
import {
  X,
  Send,
  Bot,
  Minimize2,
  Maximize2,
  Sparkles,
  Stethoscope,
  Gauge,
  ShieldAlert,
} from "lucide-react"
import { postHealthAssistant, type HealthChatApiMessage } from "@/lib/health-assistant-client"
import { cn } from "@/lib/utils"

type AssistantMeta = {
  scope?: "in_domain" | "out_of_domain"
  isError?: boolean
}

type ChatRow = HealthChatApiMessage & { id: string } & AssistantMeta

const WELCOME_ID = "welcome"

const QUICK_PROMPTS = [
  {
    label: "Risk factors",
    prompt: "What are the main risk factors for breast cancer?",
    icon: Stethoscope,
    className:
      "border-teal-200/80 bg-teal-50/90 text-teal-900 hover:bg-teal-100/95 dark:border-teal-800/60 dark:bg-teal-950/40 dark:text-teal-100 dark:hover:bg-teal-900/50",
  },
  {
    label: "Imaging analysis",
    prompt: "How does the imaging analysis classifier on this site work at a high level?",
    icon: Gauge,
    className:
      "border-cyan-200/80 bg-cyan-50/90 text-cyan-950 hover:bg-cyan-100/95 dark:border-cyan-800/50 dark:bg-cyan-950/35 dark:text-cyan-100 dark:hover:bg-cyan-900/45",
  },
  {
    label: "High risk",
    prompt: "What should I do if the risk assessment suggests high risk?",
    icon: ShieldAlert,
    className:
      "border-rose-200/80 bg-rose-50/90 text-rose-950 hover:bg-rose-100/95 dark:border-rose-900/50 dark:bg-rose-950/35 dark:text-rose-100 dark:hover:bg-rose-900/45",
  },
] as const

function toApiMessages(rows: ChatRow[]): HealthChatApiMessage[] {
  return rows.map(({ role, content }) => ({ role, content }))
}

export function FloatingAIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<ChatRow[]>([
    {
      id: WELCOME_ID,
      role: "assistant",
      content:
        "Hello — I’m your CancerPredict assistant. Ask about breast cancer basics, screening, prevention, how imaging analysis or the risk tools work, or anything else within this project’s scope.",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  useEffect(() => {
    if (!isOpen || isMinimized) return
    panelRef.current?.focus()
  }, [isOpen, isMinimized])

  const handleSend = async () => {
    const text = input.trim()
    if (!text) return

    const userMessage: ChatRow = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    }
    const nextRows = [...messages, userMessage]
    setMessages(nextRows)
    setInput("")
    setIsTyping(true)

    try {
      const { reply, scope } = await postHealthAssistant(toApiMessages(nextRows))
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: reply,
          scope,
        },
      ])
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : "Something went wrong. Please try again in a moment."
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: msg,
          isError: true,
        },
      ])
    } finally {
      setIsTyping(false)
    }
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 z-50 md:bottom-6 md:right-6">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={cn(
            "group relative flex h-14 w-14 items-center justify-center rounded-2xl md:h-16 md:w-16",
            "bg-gradient-to-br from-primary via-teal-500 to-cyan-600 text-primary-foreground",
            "shadow-lg transition-transform duration-300 hover:scale-[1.06] active:scale-[0.98]",
            "health-assistant-fab-glow",
          )}
          aria-label="Open AI Health Assistant"
        >
          <span
            className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, oklch(1 0 0 / 0.35), transparent 55%)",
            }}
            aria-hidden
          />
          <Bot
            size={28}
            className="relative z-[1] transition-transform duration-300 group-hover:-rotate-6 md:h-8 md:w-8"
          />
          <Sparkles
            className="absolute right-1.5 top-1.5 z-[1] h-4 w-4 text-amber-200 drop-shadow-sm motion-safe:animate-pulse"
            aria-hidden
          />
          <span
            className="absolute -right-0.5 -top-0.5 z-[2] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-emerald-400 dark:border-gray-900"
            aria-hidden
          />
        </button>
        <p className="pointer-events-none absolute -top-9 right-0 hidden max-w-[11rem] rounded-lg border border-border/80 bg-popover/95 px-3 py-1.5 text-center text-[11px] font-medium text-popover-foreground shadow-md backdrop-blur-sm md:block">
          Ask the assistant
        </p>
      </div>
    )
  }

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-label="AI Health Assistant"
      className={cn(
        "fixed bottom-4 right-4 z-50 flex flex-col overflow-hidden outline-none md:bottom-6 md:right-6",
        "rounded-3xl border border-border/70 bg-card/95 text-card-foreground shadow-2xl shadow-black/20 ring-1 ring-black/5 backdrop-blur-xl dark:bg-card/90 dark:ring-white/10 dark:shadow-black/40",
        "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500",
        isMinimized
          ? "h-[4.25rem] w-[calc(100vw-2rem)] md:w-[22rem]"
          : "h-[min(85vh,640px)] w-[calc(100vw-2rem)] max-w-[420px]",
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "health-assistant-header-shimmer relative shrink-0 px-4 py-3.5 text-primary-foreground",
          "bg-gradient-to-br from-primary via-teal-600 to-cyan-700 dark:from-primary dark:via-teal-500 dark:to-cyan-600",
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.35'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          aria-hidden
        />
        <div className="relative flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-2 ring-white/25 backdrop-blur-sm">
              <Bot className="h-5 w-5 md:h-6 md:w-6" />
              <Sparkles className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 text-amber-200" />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold tracking-tight md:text-base">
                Health assistant
              </h3>
              <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium opacity-95 md:text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300 ring-2 ring-white/30" />
                </span>
                <span className="truncate">Live · project topics only</span>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={() => setIsMinimized(!isMinimized)}
              className="rounded-xl p-2 text-white/95 transition hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/80"
              aria-label={isMinimized ? "Expand chat" : "Minimize chat"}
            >
              {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-xl p-2 text-white/95 transition hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/80"
              aria-label="Close assistant"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </div>

      {!isMinimized && (
        <>
          <div className="relative flex min-h-0 flex-1 flex-col bg-gradient-to-b from-muted/40 via-background to-muted/30 dark:from-muted/20 dark:via-background dark:to-muted/15">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-background/80 to-transparent dark:from-background/60" />
            <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-3 py-4 md:space-y-4 md:px-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex gap-2.5 md:gap-3",
                    msg.role === "user" ? "justify-end" : "justify-start",
                    "health-assistant-msg-in",
                  )}
                >
                  {msg.role === "assistant" && (
                    <div
                      className={cn(
                        "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl md:h-9 md:w-9",
                        "bg-gradient-to-br from-primary to-teal-600 text-primary-foreground shadow-md ring-2 ring-primary/25",
                      )}
                    >
                      <Bot className="h-4 w-4 md:h-[18px] md:w-[18px]" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[min(100%,20rem)] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm md:max-w-[85%] md:text-sm",
                      msg.role === "user" &&
                        "rounded-br-md bg-gradient-to-br from-primary to-teal-600 text-primary-foreground shadow-md ring-1 ring-primary/20",
                      msg.role === "assistant" &&
                        "rounded-bl-md border border-border/60 bg-background/90 text-foreground ring-1 ring-black/[0.03] backdrop-blur-sm dark:bg-muted/40 dark:ring-white/[0.06]",
                      msg.role === "assistant" &&
                        msg.scope === "out_of_domain" &&
                        "border-amber-200/90 bg-amber-50/80 dark:border-amber-900/50 dark:bg-amber-950/30",
                      msg.role === "assistant" &&
                        msg.isError &&
                        "border-destructive/40 bg-destructive/5 dark:bg-destructive/10",
                    )}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start gap-2.5 health-assistant-msg-in md:gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-teal-600 text-primary-foreground shadow-md md:h-9 md:w-9">
                    <Bot className="h-4 w-4 motion-safe:animate-pulse md:h-[18px] md:w-[18px]" />
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl rounded-bl-md border border-border/60 bg-background/90 px-4 py-3 shadow-sm backdrop-blur-sm dark:bg-muted/40">
                    <div className="flex gap-1.5">
                      {[0, 160, 320].map((delay) => (
                        <span
                          key={delay}
                          className="h-2 w-2 rounded-full bg-primary/50 motion-safe:animate-bounce dark:bg-primary/60"
                          style={{ animationDelay: `${delay}ms` }}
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

          <div className="shrink-0 border-t border-border/60 bg-card/90 px-3 pb-2 pt-2 backdrop-blur-md dark:bg-card/80 md:px-4">
            <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
              Suggestions
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {QUICK_PROMPTS.map(({ label, prompt, icon: Icon, className }) => (
                <button
                  key={label}
                  type="button"
                  disabled={isTyping}
                  onClick={() => setInput(prompt)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold shadow-sm transition",
                    "hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:pointer-events-none disabled:opacity-50",
                    className,
                  )}
                >
                  <Icon className="h-3.5 w-3.5 opacity-80" aria-hidden />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="shrink-0 border-t border-border/60 bg-card p-3 dark:bg-card/90 md:p-4">
            <div className="flex gap-2 rounded-2xl border border-border/80 bg-muted/30 p-1.5 pl-3 shadow-inner dark:bg-muted/20">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    if (!isTyping) void handleSend()
                  }
                }}
                placeholder="Ask about this project…"
                disabled={isTyping}
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground/80 focus:outline-none disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => void handleSend()}
                disabled={!input.trim() || isTyping}
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition",
                  "bg-gradient-to-br from-primary to-teal-600 text-primary-foreground shadow-md",
                  "hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100",
                )}
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2.5 text-center text-[10px] leading-snug text-muted-foreground">
              AI answers are informational only — not medical advice.
            </p>
          </div>
        </>
      )}
    </div>
  )
}
