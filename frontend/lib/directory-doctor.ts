import type { HealthcareProfilePublic } from "@/lib/auth"

export type DirectoryDoctor = { id: string; name: string } & HealthcareProfilePublic
