import type { User as PrismaUser } from "@prisma/client"
import type { User } from "@/lib/auth"

export function prismaUserToPublic(u: PrismaUser): User {
  let medicalHistory: string[] | undefined
  if (u.medicalHistory) {
    try {
      const parsed = JSON.parse(u.medicalHistory) as unknown
      medicalHistory = Array.isArray(parsed) ? (parsed as string[]) : undefined
    } catch {
      medicalHistory = undefined
    }
  }
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role === "healthcare" ? "healthcare" : "patient",
    dateOfBirth: u.dateOfBirth ?? undefined,
    gender: u.gender ?? undefined,
    phone: u.phone ?? undefined,
    address: u.address ?? undefined,
    medicalHistory,
    createdAt: u.createdAt.toISOString(),
  }
}
