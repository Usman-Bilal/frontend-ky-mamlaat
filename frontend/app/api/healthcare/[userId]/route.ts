import { NextResponse, type NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { healthcareProfileToPublic } from "@/lib/healthcare-profile-map"

export async function GET(_request: NextRequest, ctx: { params: Promise<{ userId: string }> }) {
  const { userId } = await ctx.params
  const row = await prisma.user.findFirst({
    where: { id: userId, role: "healthcare", healthcareProfile: { isNot: null } },
    include: { healthcareProfile: true },
  })
  if (!row?.healthcareProfile) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
  const profile = healthcareProfileToPublic(row.healthcareProfile)
  return NextResponse.json({
    id: row.id,
    name: row.name,
    ...profile,
  })
}
