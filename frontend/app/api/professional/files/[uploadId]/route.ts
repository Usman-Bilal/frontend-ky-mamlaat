import fs from "fs"
import { NextResponse, type NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/server-auth"
import { absolutePathForStorageKey } from "@/lib/patient-scan-storage"
import { getPatientScanUploadDelegate, PRISMA_SCAN_UPLOAD_OUTDATED } from "@/lib/patient-scan-upload-delegate"

export async function GET(request: NextRequest, ctx: { params: Promise<{ uploadId: string }> }) {
  const user = await getSessionUser(request)
  if (!user || user.role !== "healthcare") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const pu = getPatientScanUploadDelegate(prisma)
  if (!pu) {
    return NextResponse.json({ error: PRISMA_SCAN_UPLOAD_OUTDATED }, { status: 503 })
  }

  const { uploadId } = await ctx.params
  const upload = (await pu.findUnique({ where: { id: uploadId } })) as {
    id: string
    patientId: string
    storageKey: string
    mimeType: string
  } | null
  if (!upload) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const allowed = await prisma.appointment.findFirst({
    where: { doctorId: user.id, patientId: upload.patientId },
    select: { id: true },
  })
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const abs = absolutePathForStorageKey(upload.storageKey)
  if (!fs.existsSync(abs)) {
    return NextResponse.json({ error: "File missing" }, { status: 404 })
  }

  const buf = await fs.promises.readFile(abs)
  return new NextResponse(buf, {
    headers: {
      "Content-Type": upload.mimeType,
      "Cache-Control": "private, max-age=3600",
    },
  })
}
