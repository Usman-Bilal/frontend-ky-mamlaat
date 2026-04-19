import { ClinicalRecordType } from "@prisma/client"
import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/server-auth"

const createSchema = z.object({
  type: z.nativeEnum(ClinicalRecordType),
  title: z.string().min(1).max(500),
  summary: z.unknown(),
})

export async function GET(request: NextRequest) {
  const user = await getSessionUser(request)
  if (!user || user.role !== "patient") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const rows = await prisma.patientClinicalRecord.findMany({
    where: { patientId: user.id },
    orderBy: { createdAt: "desc" },
    take: 100,
  })
  return NextResponse.json({
    records: rows.map((r) => ({
      id: r.id,
      type: r.type,
      title: r.title,
      summary: JSON.parse(r.summaryJson) as unknown,
      createdAt: r.createdAt.toISOString(),
    })),
  })
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser(request)
  if (!user || user.role !== "patient") {
    return NextResponse.json({ error: "Only patients can create clinical activity records" }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const parsed = createSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 })
  }

  const row = await prisma.patientClinicalRecord.create({
    data: {
      patientId: user.id,
      type: parsed.data.type,
      title: parsed.data.title.trim(),
      summaryJson: JSON.stringify(parsed.data.summary ?? {}),
    },
  })

  return NextResponse.json({
    record: {
      id: row.id,
      type: row.type,
      title: row.title,
      createdAt: row.createdAt.toISOString(),
    },
  })
}
