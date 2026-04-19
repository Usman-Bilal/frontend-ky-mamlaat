import { NextResponse, type NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/server-auth"
import { writePatientScanFile } from "@/lib/patient-scan-storage"
import { getPatientScanUploadDelegate, PRISMA_SCAN_UPLOAD_OUTDATED } from "@/lib/patient-scan-upload-delegate"

const MAX_BYTES = 15 * 1024 * 1024

export async function POST(request: NextRequest) {
  const user = await getSessionUser(request)
  if (!user || user.role !== "patient") {
    return NextResponse.json({ error: "Patient sign-in required" }, { status: 401 })
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 })
  }

  const file = form.get("file")
  if (!file || !(file instanceof Blob) || file.size === 0) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 })
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File too large (max 15MB)" }, { status: 400 })
  }

  const mimeType = file.type || "application/octet-stream"
  if (!mimeType.startsWith("image/")) {
    return NextResponse.json({ error: "Only image uploads are allowed" }, { status: 400 })
  }

  const buf = Buffer.from(await file.arrayBuffer())
  let storageKey: string
  let byteLength: number
  try {
    ;({ storageKey, byteLength } = await writePatientScanFile(buf, mimeType))
  } catch (e) {
    if (e instanceof Error && e.message === "FILE_TOO_LARGE") {
      return NextResponse.json({ error: "File too large" }, { status: 400 })
    }
    console.error("scan-artifact write", e)
    return NextResponse.json({ error: "Could not store file" }, { status: 500 })
  }

  const originalFileName = file instanceof File && file.name ? file.name : null

  const pu = getPatientScanUploadDelegate(prisma)
  if (!pu) {
    return NextResponse.json({ error: PRISMA_SCAN_UPLOAD_OUTDATED }, { status: 503 })
  }

  const row = (await pu.create({
    data: {
      patientId: user.id,
      storageKey,
      mimeType,
      originalFileName,
      byteLength,
    },
  })) as { id: string; storageKey: string; mimeType: string; originalFileName: string | null }

  return NextResponse.json({
    artifactId: row.id,
    storageKey: row.storageKey,
    mimeType: row.mimeType,
    originalFileName: row.originalFileName,
  })
}
