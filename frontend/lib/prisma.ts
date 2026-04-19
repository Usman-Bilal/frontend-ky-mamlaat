import { PrismaClient } from "@prisma/client"

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined }

/** Production: one PrismaClient per process. Dev: new client per module load so `prisma generate` is picked up after a dev restart (avoid caching a pre-migration client on `globalThis`). */
export const prisma =
  process.env.NODE_ENV === "production"
    ? (globalForPrisma.prisma ??= new PrismaClient({ log: ["error"] }))
    : new PrismaClient({
        log: ["error", "warn"],
      })

if (process.env.NODE_ENV === "production") {
  globalForPrisma.prisma = prisma
}
