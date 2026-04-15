"use client"

import { useState, useEffect, useRef } from "react"
import { X, Send, Bot, Minimize2, Maximize2, Sparkles } from "lucide-react"

export function FloatingAIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI Health Assistant. I can answer questions about breast cancer, risk factors, prevention, and our prediction system. What would you like to know?",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { role: "user", content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const responses = [
        "That's a great question! Based on current research, regular screening and maintaining a healthy lifestyle are key factors in breast cancer prevention. Would you like more specific information?",
        "I understand your concern. Our quantum-inspired prediction system analyzes multiple risk factors to provide accurate assessments. Remember, this tool is designed to support, not replace, professional medical advice.",
        "The risk factors include age, family history, genetic mutations (like BRCA1/2), lifestyle factors, and hormonal influences. Would you like me to explain any of these in detail?",
        "Early detection through regular mammograms significantly improves treatment outcomes. The recommended screening age varies based on risk factors and family history.",
        "I'm here to provide general health information. For personalized medical advice and diagnosis, please consult with a qualified healthcare provider or oncologist.",
      ]

      const aiResponse = {
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full p-4 md:p-5 shadow-2xl transition-all duration-300 hover:scale-110 z-50 group"
        aria-label="Open AI Health Assistant"
      >
        <Bot size={28} className="md:w-8 md:h-8 group-hover:rotate-12 transition-transform duration-300" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-white"></span>
        </span>
        <div className="absolute -top-12 right-0 bg-gray-900 text-white text-sm px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
          Ask me anything!
        </div>
      </button>
    )
  }

  return (
    <div
      className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 bg-white dark:bg-gray-900 border-2 border-blue-500/30 rounded-2xl shadow-2xl flex flex-col z-50 transition-all duration-300 ${
        isMinimized
          ? "w-[calc(100vw-2rem)] md:w-80 h-16"
          : "w-[calc(100vw-2rem)] md:w-96 h-[85vh] md:h-[600px] max-h-[600px]"
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Bot size={28} className="animate-pulse" />
            <Sparkles size={14} className="absolute -top-1 -right-1 text-yellow-300" />
          </div>
          <div>
            <h3 className="font-bold text-lg">AI Health Assistant</h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <p className="text-xs opacity-90">Online • Ready to help</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hover:bg-white/20 rounded-lg p-2 transition"
            aria-label={isMinimized ? "Maximize" : "Minimize"}
          >
            {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-white/20 rounded-lg p-2 transition"
            aria-label="Close assistant"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 bg-gray-50 dark:bg-gray-800/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mr-2 flex-shrink-0">
                    <Bot size={16} className="md:w-[18px] md:h-[18px] text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] md:max-w-[75%] p-2.5 md:p-3 rounded-2xl shadow-sm text-sm md:text-base ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-blue-600 to-blue-500 text-white rounded-br-none"
                      : "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-bl-none border border-gray-200 dark:border-gray-600"
                  }`}
                >
                  <p className="text-xs md:text-sm leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mr-2">
                  <Bot size={16} className="md:w-[18px] md:h-[18px] text-white" />
                </div>
                <div className="bg-white dark:bg-gray-700 p-3 rounded-2xl rounded-bl-none border border-gray-200 dark:border-gray-600">
                  <div className="flex gap-1">
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-3 md:px-4 py-2 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <button
                onClick={() => setInput("What are the main risk factors for breast cancer?")}
                className="text-[10px] md:text-xs px-2.5 md:px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full hover:bg-blue-200 dark:hover:bg-blue-900/50 transition whitespace-nowrap"
              >
                Risk Factors
              </button>
              <button
                onClick={() => setInput("How accurate is your prediction system?")}
                className="text-[10px] md:text-xs px-2.5 md:px-3 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full hover:bg-purple-200 dark:hover:bg-purple-900/50 transition whitespace-nowrap"
              >
                Accuracy
              </button>
              <button
                onClick={() => setInput("What should I do if I have a high risk?")}
                className="text-[10px] md:text-xs px-2.5 md:px-3 py-1.5 bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 rounded-full hover:bg-pink-200 dark:hover:bg-pink-900/50 transition whitespace-nowrap"
              >
                High Risk
              </button>
            </div>
          </div>

          {/* Input */}
          <div className="p-3 md:p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && !isTyping && handleSend()}
                placeholder="Ask me anything..."
                disabled={isTyping}
                className="flex-1 px-3 md:px-4 py-2 md:py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-xs md:text-sm disabled:opacity-50 disabled:cursor-not-allowed transition"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-2 md:p-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                aria-label="Send message"
              >
                <Send size={18} className="md:w-5 md:h-5" />
              </button>
            </div>
            <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
              AI responses are for informational purposes only
            </p>
          </div>
        </>
      )}
    </div>
  )
}
