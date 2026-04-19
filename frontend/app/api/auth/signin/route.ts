import { NextResponse } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { verifyPassword } from "@/lib/password"
import { prismaUserToPublic } from "@/lib/db-user"
import { buildSessionCookie } from "@/lib/session"

const signinSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const parsed = signinSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 })
  }

  const { email, password } = parsed.data
  const normalizedEmail = email.trim().toLowerCase()

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    include: { healthcareProfile: true },
  })
  if (!user) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
  }

  const ok = await verifyPassword(password, user.passwordHash)
  if (!ok) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
  }

  const publicUser = prismaUserToPublic(user)
  const res = NextResponse.json({ user: publicUser })
  const cookie = await buildSessionCookie(user.id, publicUser.role)
  res.cookies.set(cookie.name, cookie.value, cookie.options)
  return res
}
