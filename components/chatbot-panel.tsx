"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Send, MessageCircle } from "lucide-react"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
}

const FAQ_RESPONSES = {
  "what is breast cancer":
    "Breast cancer is a disease where malignant cells form in the breast tissue. It's the most common cancer among women. Early detection significantly improves treatment outcomes.",
  "risk factors":
    "Key risk factors include: family history, age, BMI, smoking, hormonal therapy, BRCA mutations, pregnancy history, and early menarche/late menopause.",
  prevention:
    "Reduce risk through: regular exercise, maintaining healthy BMI, limiting alcohol, avoiding smoking, breastfeeding if possible, and regular screening.",
  "low risk": "Low risk means less than 15% chance. Continue with regular screening and maintain a healthy lifestyle.",
  "medium risk":
    "Medium risk means 15-30% chance. Consult with a healthcare provider about enhanced screening protocols.",
  "high risk":
    "High risk means above 30% chance. Strongly recommend immediate consultation with an oncologist for personalized screening plan.",
  biopsy: "A biopsy removes tissue sample for examination. It's the only definitive way to diagnose breast cancer.",
  mammogram:
    "A mammogram is an X-ray of the breast used for cancer screening and diagnosis. Regular mammograms are recommended from age 40-50+.",
}

export function ChatbotPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "Hello! I'm your AI health assistant. I can answer questions about breast cancer, risk factors, prevention, and our prediction system. What would you like to know?",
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
  }, [messages])

  const findResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase()

    for (const [key, response] of Object.entries(FAQ_RESPONSES)) {
      if (lowerQuery.includes(key)) {
        return response
      }
    }

    return "I'm not sure about that. Could you ask about breast cancer, risk factors, prevention, or our prediction system? You can also check our documentation."
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    // Simulate bot thinking
    await new Promise((resolve) => setTimeout(resolve, 800))

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      type: "bot",
      content: findResponse(input),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, botResponse])
    setLoading(false)
  }

  return (
    <div className="bg-card rounded-lg border border-border shadow-lg flex flex-col h-full max-h-screen lg:max-h-[600px]">
      <div className="bg-secondary text-secondary-foreground p-4 rounded-t-lg flex items-center gap-2">
        <MessageCircle size={20} />
        <h3 className="font-semibold">AI Health Assistant</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                msg.type === "user"
                  ? "bg-secondary text-secondary-foreground rounded-br-none"
                  : "bg-muted text-foreground rounded-bl-none"
              }`}
            >
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-muted text-foreground px-4 py-2 rounded-lg rounded-bl-none">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                <div
                  className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                  style={{ animationDelay: "100ms" }}
                />
                <div
                  className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                  style={{ animationDelay: "200ms" }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="border-t border-border p-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
          className="flex-1 px-3 py-2 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-secondary text-secondary-foreground p-2 rounded-lg hover:opacity-90 transition disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  )
}
