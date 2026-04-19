import { NextResponse, type NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/server-auth"

function maskEmail(email: string) {
  const at = email.indexOf("@")
  if (at <= 1) return "***"
  return `${email.slice(0, 2)}***${email.slice(at)}`
}

export async function GET(request: NextRequest) {
  const user = await getSessionUser(request)
  if (!user || user.role !== "healthcare") {
    return NextResponse.json({ error: "Healthcare sign-in required" }, { status: 401 })
  }

  const appointments = await prisma.appointment.findMany({
    where: { doctorId: user.id },
    include: {
      patient: { select: { id: true, name: true, email: true, phone: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 200,
  })

  return NextResponse.json({
    profile: user.healthcareProfile ?? null,
    user: { id: user.id, name: user.name, email: user.email },
    appointments: appointments.map((a) => ({
      id: a.id,
      bookingId: a.bookingId,
      appointmentId: a.appointmentId,
      patientName: a.patient.name,
      patientEmailMasked: maskEmail(a.patient.email),
      appointmentDate: a.appointmentDate,
      appointmentTime: a.appointmentTime,
      consultationType: a.consultationType,
      status: a.status,
      totalAmount: a.totalAmount,
      createdAt: a.createdAt.toISOString(),
    })),
  })
}
