import type { NextRequest } from "next/server"
import { cookies } from "next/headers"
import { prisma } from "@/lib/prisma"
import { prismaUserToPublic } from "@/lib/db-user"
import type { User } from "@/lib/auth"
import { verifySessionToken } from "@/lib/session"

export async function getSessionPayload(request: NextRequest) {
  const raw = request.cookies.get("cp_session")?.value
  if (!raw) return null
  return verifySessionToken(raw)
}

async function loadUserFromSessionCookie(raw: string | undefined): Promise<User | null> {
  if (!raw) return null
  const session = await verifySessionToken(raw)
  if (!session) return null
  const row = await prisma.user.findUnique({
    where: { id: session.sub },
    include: { healthcareProfile: true },
  })
  if (!row) return null
  if (row.role !== session.role) return null
  return prismaUserToPublic(row)
}

export async function getSessionUser(request: NextRequest): Promise<User | null> {
  return loadUserFromSessionCookie(request.cookies.get("cp_session")?.value)
}

/** For Server Components (e.g. root layout) — reads the session cookie from `next/headers`. */
export async function getSessionUserFromCookies(): Promise<User | null> {
  const cookieStore = await cookies()
  return loadUserFromSessionCookie(cookieStore.get("cp_session")?.value)
}
