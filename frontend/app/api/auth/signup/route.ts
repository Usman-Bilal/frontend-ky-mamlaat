import { NextResponse } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { hashPassword } from "@/lib/password"
import { prismaUserToPublic } from "@/lib/db-user"
import { buildSessionCookie } from "@/lib/session"

const signupSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(6),
    name: z.string().min(1),
    role: z.enum(["patient", "healthcare"]),
    dateOfBirth: z.string().optional(),
    gender: z.string().optional(),
    phone: z.string().optional(),
    specialty: z.string().optional(),
    hospital: z.string().optional(),
    experienceYears: z.coerce.number().int().min(0).max(60).optional(),
    fee: z.coerce.number().min(0).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.role === "healthcare") {
      if (!data.specialty?.trim()) {
        ctx.addIssue({ code: "custom", message: "Specialty is required for healthcare accounts", path: ["specialty"] })
      }
      if (!data.hospital?.trim()) {
        ctx.addIssue({
          code: "custom",
          message: "Hospital or practice name is required for healthcare accounts",
          path: ["hospital"],
        })
      }
    }
  })

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const parsed = signupSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 })
  }

  const { email, password, name, role, dateOfBirth, gender, phone, specialty, hospital, experienceYears, fee } =
    parsed.data
  const normalizedEmail = email.trim().toLowerCase()

  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } })
  if (existing) {
    return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 })
  }

  const passwordHash = await hashPassword(password)

  const created = await prisma.$transaction(async (tx) => {
    const u = await tx.user.create({
      data: {
        email: normalizedEmail,
        passwordHash,
        name: name.trim(),
        role,
        dateOfBirth: dateOfBirth || null,
        gender: gender || null,
        phone: phone || null,
      },
    })
    if (role === "healthcare") {
      await tx.healthcareProfile.create({
        data: {
          userId: u.id,
          specialty: specialty!.trim(),
          hospital: hospital!.trim(),
          experienceYears: experienceYears ?? 0,
          fee: fee ?? 0,
          rating: 4.5,
          available: true,
          languagesJson: JSON.stringify(["English"]),
          qualificationsJson: JSON.stringify([]),
          scheduleJson: JSON.stringify([]),
        },
      })
    }
    return tx.user.findUnique({
      where: { id: u.id },
      include: { healthcareProfile: true },
    })
  })

  if (!created) {
    return NextResponse.json({ error: "Sign up failed" }, { status: 500 })
  }

  const publicUser = prismaUserToPublic(created)
  const res = NextResponse.json({ user: publicUser })
  const cookie = await buildSessionCookie(created.id, publicUser.role)
  res.cookies.set(cookie.name, cookie.value, cookie.options)
  return res
}
