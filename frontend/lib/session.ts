const COOKIE_NAME = "cp_session"
const SESSION_DAYS = 7

function getSecret(): string {
  const s = process.env.AUTH_SECRET
  if (s && s.length >= 16) return s
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET must be set to at least 16 characters in production")
  }
  return "dev-only-insecure-auth-secret-min-32-chars"
}

const encoder = new TextEncoder()

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = ""
  for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]!)
  const b64 = btoa(binary)
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

function base64UrlToBytes(b64url: string): Uint8Array {
  const pad = b64url.length % 4 === 0 ? "" : "=".repeat(4 - (b64url.length % 4))
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/") + pad
  const binary = atob(b64)
  const out = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i)!
  return out
}

async function hmacKey(): Promise<CryptoKey> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(getSecret()))
  return crypto.subtle.importKey("raw", digest, { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"])
}

export type SessionPayload = {
  sub: string
  role: "patient" | "healthcare"
  exp: number
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  const data = encoder.encode(JSON.stringify(payload))
  const key = await hmacKey()
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, data))
  return `${bytesToBase64Url(data)}.${bytesToBase64Url(sig)}`
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  const dot = token.lastIndexOf(".")
  if (dot <= 0) return null
  const dataPart = token.slice(0, dot)
  const sigPart = token.slice(dot + 1)
  let data: Uint8Array
  let sig: Uint8Array
  try {
    data = base64UrlToBytes(dataPart)
    sig = base64UrlToBytes(sigPart)
  } catch {
    return null
  }
  const key = await hmacKey()
  const ok = await crypto.subtle.verify("HMAC", key, sig, data)
  if (!ok) return null
  try {
    const payload = JSON.parse(new TextDecoder().decode(data)) as SessionPayload
    if (typeof payload.sub !== "string" || (payload.role !== "patient" && payload.role !== "healthcare")) {
      return null
    }
    if (typeof payload.exp !== "number" || payload.exp < Date.now() / 1000) return null
    return payload
  } catch {
    return null
  }
}

export function sessionCookieName(): typeof COOKIE_NAME {
  return COOKIE_NAME
}

export async function buildSessionCookie(userId: string, role: "patient" | "healthcare") {
  const exp = Math.floor(Date.now() / 1000) + SESSION_DAYS * 24 * 60 * 60
  const value = await signSessionToken({ sub: userId, role, exp })
  const secure = process.env.NODE_ENV === "production"
  return {
    name: COOKIE_NAME,
    value,
    options: {
      httpOnly: true,
      secure,
      sameSite: "lax" as const,
      path: "/",
      maxAge: SESSION_DAYS * 24 * 60 * 60,
    },
  }
}

export function clearSessionCookie() {
  return {
    name: COOKIE_NAME,
    value: "",
    options: {
      httpOnly: true,
      path: "/",
      maxAge: 0,
    },
  }
}
