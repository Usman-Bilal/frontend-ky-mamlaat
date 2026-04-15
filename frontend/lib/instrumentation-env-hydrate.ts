import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

const HYDRATE_KEYS = new Set([
  "GEMINI_API_KEY",
  "GOOGLE_GENERATIVE_AI_API_KEY",
  "GEMINI_MODEL",
  "GROQ_API_KEY",
  "GROQ_MODEL",
])

function parseAndApplyEnvFile(filePath: string) {
  if (!existsSync(filePath)) return
  let raw = readFileSync(filePath, "utf8")
  if (raw.charCodeAt(0) === 0xfeff) raw = raw.slice(1)
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const eq = trimmed.indexOf("=")
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim().replace(/^\uFEFF/, "")
    if (!HYDRATE_KEYS.has(key)) continue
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

/** Called from `instrumentation.ts` on Node runtime only. */
export function hydrateConsultLlmEnvFromDisk() {
  const tried = new Set<string>()
  const tryFile = (p: string) => {
    if (tried.has(p)) return
    tried.add(p)
    parseAndApplyEnvFile(p)
  }

  let dir = process.cwd()
  for (let i = 0; i < 14; i++) {
    tryFile(path.join(dir, ".env.local"))
    tryFile(path.join(dir, ".env"))
    const hasNext =
      existsSync(path.join(dir, "next.config.mjs")) ||
      existsSync(path.join(dir, "next.config.js")) ||
      existsSync(path.join(dir, "next.config.ts"))
    if (hasNext) {
      tryFile(path.join(dir, ".env.local"))
      tryFile(path.join(dir, ".env"))
    }
    const parent = path.dirname(dir)
    if (parent === dir) break
    dir = parent
  }

  tryFile(path.join(process.cwd(), "frontend", ".env.local"))
  tryFile(path.join(process.cwd(), "frontend", ".env"))
}
