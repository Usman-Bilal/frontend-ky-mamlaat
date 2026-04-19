import type { PrismaClient } from "@prisma/client"

export const PRISMA_SCAN_UPLOAD_OUTDATED =
  "The server is running an outdated Prisma client. Stop the dev server, run `npx prisma generate`, then start `npm run dev` again."

type ScanUploadDelegate = {
  findMany: (args: object) => Promise<object[]>
  findUnique: (args: object) => Promise<object | null>
  create: (args: object) => Promise<object>
}

/** Runtime guard: after schema changes, run `prisma generate` and restart dev or this delegate is missing. */
export function getPatientScanUploadDelegate(prisma: PrismaClient): ScanUploadDelegate | null {
  const d = (prisma as unknown as { patientScanUpload?: unknown }).patientScanUpload
  if (
    d &&
    typeof d === "object" &&
    d !== null &&
    "findMany" in d &&
    "findUnique" in d &&
    "create" in d &&
    typeof (d as { findMany: unknown }).findMany === "function"
  ) {
    return d as ScanUploadDelegate
  }
  return null
}
