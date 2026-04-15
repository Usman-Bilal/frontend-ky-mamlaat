import fs from "node:fs"
import path from "path"
import { fileURLToPath } from "url"
import nextEnv from "@next/env"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
// Load `.env` from this app root (reliable when using `npm run dev --prefix frontend` / Turbopack)
nextEnv.loadEnvConfig(__dirname, process.env.NODE_ENV !== "production")

const CONSULT_LLM_KEYS = new Set([
  "GEMINI_API_KEY",
  "GOOGLE_GENERATIVE_AI_API_KEY",
  "GEMINI_MODEL",
  "GROQ_API_KEY",
  "GROQ_MODEL",
])

/** Push LLM keys from `frontend/.env` into `process.env` (Turbopack + API routes). */
function forceConsultLlmEnvFromDotenv() {
  const envPath = path.join(__dirname, ".env")
  if (!fs.existsSync(envPath)) return
  let raw = fs.readFileSync(envPath, "utf8")
  if (raw.charCodeAt(0) === 0xfeff) raw = raw.slice(1)
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const eq = trimmed.indexOf("=")
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim().replace(/^\uFEFF/, "")
    if (!CONSULT_LLM_KEYS.has(key)) continue
    let val = trimmed.slice(eq + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    process.env[key] = val
  }
}
forceConsultLlmEnvFromDotenv()

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Monorepo: parent `project/package.json` has no node_modules; Tailwind v4
  // `@import "tailwindcss"` must resolve from this app directory.
  turbopack: {
    root: __dirname,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
