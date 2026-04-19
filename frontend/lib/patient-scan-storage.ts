import fs from "fs"
import path from "path"
import { randomUUID } from "crypto"

const MAX_BYTES = 15 * 1024 * 1024

export function patientScansDir(): string {
  const dir = path.join(process.cwd(), ".data", "patient-scans")
  fs.mkdirSync(dir, { recursive: true })
  return dir
}

export function absolutePathForStorageKey(storageKey: string): string {
  const safe = path.basename(storageKey)
  return path.join(patientScansDir(), safe)
}

export function extensionForMime(mime: string): string {
  if (mime === "image/png") return ".png"
  if (mime === "image/webp") return ".webp"
  if (mime === "image/jpeg" || mime === "image/jpg") return ".jpg"
  return ".bin"
}

export async function writePatientScanFile(
  buf: Buffer,
  mimeType: string,
): Promise<{ storageKey: string; byteLength: number }> {
  if (buf.byteLength > MAX_BYTES) {
    throw new Error("FILE_TOO_LARGE")
  }
  const storageKey = `${randomUUID()}${extensionForMime(mimeType)}`
  const dest = absolutePathForStorageKey(storageKey)
  await fs.promises.writeFile(dest, buf)
  return { storageKey, byteLength: buf.byteLength }
}
