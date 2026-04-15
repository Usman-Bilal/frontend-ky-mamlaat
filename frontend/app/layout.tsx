import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { FloatingAIAssistant } from "@/components/floating-ai-assistant"
import "./globals.css"

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "CancerPredict AI | AI-Based Breast Cancer Early Detection System",
  description: "Advanced AI-powered breast cancer early detection and risk prediction system using intelligent screening technology",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className={`font-poppins antialiased bg-white text-gray-900`}>
        {children}
        <FloatingAIAssistant />
        <Analytics />
      </body>
    </html>
  )
}
