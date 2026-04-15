import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

/** Dynamic names so Turbopack does not replace `process.env.X` with `undefined`. */
const GEMINI_API_KEY = ["GEMINI", "API", "KEY"].join("_")
const GOOGLE_GEN_AI_KEY = ["GOOGLE", "GENERATIVE", "AI", "API", "KEY"].join("_")
const GEMINI_MODEL = ["GEMINI", "MODEL"].join("_")
const GROQ_API_KEY = ["GROQ", "API", "KEY"].join("_")
const GROQ_MODEL = ["GROQ", "MODEL"].join("_")

/** Default avoids 2.0 free-tier “limit: 0” in some projects; override with GEMINI_MODEL in .env */
export const DEFAULT_GEMINI_MODEL = "gemini-1.5-flash"
export const DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile"

export type ConsultProviders = {
  gemini: { apiKey: string; model: string } | null
  groq: { apiKey: string; model: string } | null
}

function parseDotEnvFile(filePath: string): Record<string, string> {
  const out: Record<string, string> = {}
  if (!existsSync(filePath)) return out
  let raw = readFileSync(filePath, "utf8")
  if (raw.charCodeAt(0) === 0xfeff) raw = raw.slice(1)
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const eq = trimmed.indexOf("=")
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim().replace(/^\uFEFF/, "")
    let val = trimmed.slice(eq + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    out[key] = val
  }
  return out
}

function dotEnvFilesFromWalk(): string[] {
  const files: string[] = []
  let dir = process.cwd()
  for (let i = 0; i < 12; i++) {
    const nextCfg =
      existsSync(path.join(dir, "next.config.mjs")) ||
      existsSync(path.join(dir, "next.config.js")) ||
      existsSync(path.join(dir, "next.config.ts"))
    if (nextCfg) {
      files.push(path.join(dir, ".env.local"), path.join(dir, ".env"))
    }
    const parent = path.dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  return files
}

function envFileCandidates(): string[] {
  const cwd = process.cwd()
  return [
    ...new Set([
      ...dotEnvFilesFromWalk(),
      path.join(cwd, ".env.local"),
      path.join(cwd, ".env"),
      path.join(cwd, "frontend", ".env.local"),
      path.join(cwd, "frontend", ".env"),
    ]),
  ]
}

function getEnv(name: string): string | undefined {
  const fromProcess = (process.env as Record<string, string | undefined>)[name]?.trim()
  if (fromProcess) return fromProcess
  for (const file of envFileCandidates()) {
    const v = parseDotEnvFile(file)[name]?.trim()
    if (v) return v
  }
  return undefined
}

/** Both keys when present — used to fall back from Gemini (e.g. 429 quota) to Groq. */
export function getAllConsultProviders(): ConsultProviders {
  const geminiKey = getEnv(GEMINI_API_KEY) || getEnv(GOOGLE_GEN_AI_KEY)
  const groqKey = getEnv(GROQ_API_KEY)
  return {
    gemini: geminiKey
      ? {
          apiKey: geminiKey,
          model: getEnv(GEMINI_MODEL) || DEFAULT_GEMINI_MODEL,
        }
      : null,
    groq: groqKey
      ? {
          apiKey: groqKey,
          model: getEnv(GROQ_MODEL) || DEFAULT_GROQ_MODEL,
        }
      : null,
  }
}

export type ConsultLlmConfig =
  | { provider: "gemini"; apiKey: string; model: string }
  | { provider: "groq"; apiKey: string; model: string }

/**
 * Prefer Gemini when a Gemini key exists; otherwise Groq.
 */
export function getConsultLlmConfig(): ConsultLlmConfig | null {
  const p = getAllConsultProviders()
  if (p.gemini) return { provider: "gemini", apiKey: p.gemini.apiKey, model: p.gemini.model }
  if (p.groq) return { provider: "groq", apiKey: p.groq.apiKey, model: p.groq.model }
  return null
}
