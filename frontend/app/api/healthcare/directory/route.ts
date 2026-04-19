import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { healthcareProfileToPublic } from "@/lib/healthcare-profile-map"

/** Public directory of registered healthcare professionals (no emails). */
export async function GET() {
  const rows = await prisma.user.findMany({
    where: { role: "healthcare", healthcareProfile: { isNot: null } },
    include: { healthcareProfile: true },
    orderBy: { name: "asc" },
  })

  const list = rows
    .filter((r) => r.healthcareProfile)
    .map((r) => {
      const p = healthcareProfileToPublic(r.healthcareProfile!)
      return {
        id: r.id,
        name: r.name,
        ...p,
      }
    })

  return NextResponse.json({ doctors: list })
}
