import type { HealthcareProfile } from "@prisma/client"
import type { HealthcareProfilePublic } from "@/lib/auth"

function parseJsonArray(raw: string | null | undefined, fallback: string[]): string[] {
  if (!raw) return fallback
  try {
    const v = JSON.parse(raw) as unknown
    return Array.isArray(v) && v.every((x) => typeof x === "string") ? (v as string[]) : fallback
  } catch {
    return fallback
  }
}

function parseSchedule(raw: string | null | undefined): { day: string; slots: string[] }[] {
  if (!raw) return []
  try {
    const v = JSON.parse(raw) as unknown
    if (!Array.isArray(v)) return []
    return v
      .filter(
        (row): row is { day: string; slots: string[] } =>
          row &&
          typeof row === "object" &&
          typeof (row as { day?: string }).day === "string" &&
          Array.isArray((row as { slots?: unknown }).slots),
      )
      .map((row) => ({
        day: row.day,
        slots: (row.slots as unknown[]).filter((s): s is string => typeof s === "string"),
      }))
  } catch {
    return []
  }
}

export function healthcareProfileToPublic(p: HealthcareProfile): HealthcareProfilePublic {
  return {
    specialty: p.specialty,
    hospital: p.hospital,
    experienceYears: p.experienceYears,
    fee: p.fee,
    rating: p.rating,
    bio: p.bio ?? undefined,
    address: p.address ?? undefined,
    languages: parseJsonArray(p.languagesJson, []),
    qualifications: parseJsonArray(p.qualificationsJson, []),
    schedule: parseSchedule(p.scheduleJson),
    available: p.available,
    nextSlotNote: p.nextSlotNote,
  }
}
