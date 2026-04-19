import { NextResponse, type NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/server-auth"
import { getPatientScanUploadDelegate } from "@/lib/patient-scan-upload-delegate"

function safeJsonParse(raw: string, fallback: unknown): unknown {
  const t = raw?.trim()
  if (!t) return fallback
  try {
    return JSON.parse(t) as unknown
  } catch {
    return { _parseError: true as const, _rawPreview: t.slice(0, 800) }
  }
}

function parseMedicalHistory(raw: string | null): string[] | null {
  if (!raw) return null
  try {
    const v = JSON.parse(raw) as unknown
    return Array.isArray(v) && v.every((x) => typeof x === "string") ? (v as string[]) : null
  } catch {
    return null
  }
}

export async function GET(request: NextRequest, ctx: { params: Promise<{ appointmentId: string }> }) {
  const user = await getSessionUser(request)
  if (!user || user.role !== "healthcare") {
    return NextResponse.json({ error: "Healthcare sign-in required" }, { status: 401 })
  }

  const { appointmentId } = await ctx.params

  const appointment = await prisma.appointment.findFirst({
    where: { id: appointmentId, doctorId: user.id },
    include: {
      patient: true,
    },
  })

  if (!appointment) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 })
  }

  const patientId = appointment.patientId
  const p = appointment.patient

  const pu = getPatientScanUploadDelegate(prisma)

  const [clinicalRecords, scanUploads] = await Promise.all([
    prisma.patientClinicalRecord.findMany({
      where: { patientId },
      orderBy: { createdAt: "asc" },
    }),
    pu
      ? pu.findMany({
          where: { patientId },
          orderBy: { createdAt: "asc" },
        })
      : Promise.resolve([]),
  ])

  return NextResponse.json({
    appointment: {
      id: appointment.id,
      bookingId: appointment.bookingId,
      appointmentId: appointment.appointmentId,
      appointmentDate: appointment.appointmentDate,
      appointmentTime: appointment.appointmentTime,
      consultationType: appointment.consultationType,
      baseAmount: appointment.baseAmount,
      taxes: appointment.taxes,
      totalAmount: appointment.totalAmount,
      status: appointment.status,
      createdAt: appointment.createdAt.toISOString(),
    },
    patient: {
      id: p.id,
      name: p.name,
      email: p.email,
      phone: p.phone,
      dateOfBirth: p.dateOfBirth,
      gender: p.gender,
      address: p.address,
      medicalHistory: parseMedicalHistory(p.medicalHistory),
      medicalHistoryRaw: p.medicalHistory,
      accountCreatedAt: p.createdAt.toISOString(),
    },
    scanUploads: (scanUploads as { id: string; mimeType: string; originalFileName: string | null; byteLength: number; createdAt: Date }[]).map(
      (u) => ({
        id: u.id,
        mimeType: u.mimeType,
        originalFileName: u.originalFileName,
        byteLength: u.byteLength,
        createdAt: u.createdAt.toISOString(),
        url: `/api/professional/files/${u.id}`,
      }),
    ),
    clinicalRecords: clinicalRecords.map((r) => ({
      id: r.id,
      type: r.type,
      title: r.title,
      summary: safeJsonParse(r.summaryJson, {}),
      createdAt: r.createdAt.toISOString(),
    })),
  })
}
