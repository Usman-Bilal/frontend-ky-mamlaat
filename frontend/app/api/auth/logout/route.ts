import { NextResponse } from "next/server"
import { clearSessionCookie } from "@/lib/session"

export async function POST() {
  const res = NextResponse.json({ ok: true })
  const cleared = clearSessionCookie()
  res.cookies.set(cleared.name, cleared.value, cleared.options)
  return res
}
