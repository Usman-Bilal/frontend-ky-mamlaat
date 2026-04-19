import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/server-auth"

const createSchema = z.object({
  doctorId: z.string().min(1),
  appointmentDate: z.string().min(1),
  appointmentTime: z.string().min(1),
  consultationType: z.string().min(1),
  baseAmount: z.number().nonnegative(),
  patientName: z.string().optional(),
  patientEmail: z.string().email().optional(),
  patientPhone: z.string().optional(),
})

function randomId(prefix: string) {
  return `${prefix}${Date.now()}${Math.random().toString(36).slice(2, 11).toUpperCase()}`
}

export async function POST(request: NextRequest) {
  const sessionUser = await getSessionUser(request)
  if (!sessionUser || sessionUser.role !== "patient") {
    return NextResponse.json({ error: "Sign in as a patient to book appointments" }, { status: 401 })
  }
  const patient = sessionUser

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

  const { doctorId, appointmentDate, appointmentTime, consultationType, baseAmount, patientName, patientEmail, patientPhone } =
    parsed.data

  const doctor = await prisma.user.findFirst({
    where: { id: doctorId, role: "healthcare", healthcareProfile: { isNot: null } },
  })
  if (!doctor) {
    return NextResponse.json({ error: "Doctor not found" }, { status: 404 })
  }

  const taxes = baseAmount * 0.1
  const totalAmount = baseAmount + taxes
  const bookingId = randomId("BK")
  const appointmentId = randomId("AP")

  const appt = await prisma.appointment.create({
    data: {
      bookingId,
      appointmentId,
      patientId: patient.id,
      doctorId,
      appointmentDate,
      appointmentTime,
      consultationType,
      baseAmount,
      taxes,
      totalAmount,
      status: "confirmed",
    },
  })

  return NextResponse.json({
    booking: {
      bookingId: appt.bookingId,
      appointmentId: appt.appointmentId,
      patientName: patientName?.trim() || patient.name,
      patientEmail: patientEmail?.trim().toLowerCase() || patient.email,
      patientPhone: patientPhone?.trim() || patient.phone || "",
      appointmentDate: appt.appointmentDate,
      appointmentTime: appt.appointmentTime,
      doctorName: doctor.name,
      consultationType: appt.consultationType,
      baseAmount: appt.baseAmount,
      taxes: appt.taxes,
      totalAmount: appt.totalAmount,
    },
  })
}
