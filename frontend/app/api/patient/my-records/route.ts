import { ClinicalRecordType } from "@prisma/client"
import { NextResponse, type NextRequest } from "next/server"
import type { MyRecordCategory, MyRecordItem } from "@/lib/my-records-types"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/server-auth"
import { getPatientScanUploadDelegate } from "@/lib/patient-scan-upload-delegate"

function safeJsonParse(raw: string): unknown {
  try {
    return JSON.parse(raw) as unknown
  } catch {
    return null
  }
}

function clinicalCategory(t: ClinicalRecordType): MyRecordCategory {
  if (t === ClinicalRecordType.scan_result) return "imaging"
  return "consult"
}

function clinicalSubtitle(type: ClinicalRecordType, summary: unknown): string | null {
  if (!summary || typeof summary !== "object") return null
  const o = summary as Record<string, unknown>
  if (type === ClinicalRecordType.scan_result) {
    const cat = o.category
    const conf = o.confidence
    if (typeof cat === "string") {
      return typeof conf === "number" ? `${cat} · ${(conf * 100).toFixed(0)}% confidence` : cat
    }
  }
  if (type === ClinicalRecordType.scan_ai_consult || type === ClinicalRecordType.medical_report_consult) {
    const lim = o.limitations
    if (typeof lim === "string" && lim.length) return lim.slice(0, 120) + (lim.length > 120 ? "…" : "")
    const title = o.title
    if (typeof title === "string") return title.slice(0, 120)
  }
  return null
}

function riskSubtitle(output: unknown): string | null {
  if (!output || typeof output !== "object") return null
  const o = output as Record<string, unknown>
  const level = o.riskLevel
  const pct = o.riskPercentage
  const ct = o.cancerType
  const parts: string[] = []
  if (typeof level === "string") parts.push(String(level))
  if (typeof pct === "number") parts.push(`${pct.toFixed(0)}%`)
  if (typeof ct === "string") parts.push(ct)
  return parts.length ? parts.join(" · ") : null
}

function parseDayStartUtc(ymd: string | null): number | null {
  if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return null
  return new Date(`${ymd}T00:00:00.000Z`).getTime()
}

function parseDayEndUtc(ymd: string | null): number | null {
  if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return null
  return new Date(`${ymd}T23:59:59.999Z`).getTime()
}

const MAX_DETAIL_CHARS = 48_000

function boundDetail(d: unknown): unknown {
  const s = JSON.stringify(d)
  if (s.length <= MAX_DETAIL_CHARS) return d
  return { _truncated: true, preview: s.slice(0, MAX_DETAIL_CHARS) + "…" }
}

export async function GET(request: NextRequest) {
  const user = await getSessionUser(request)
  if (!user || user.role !== "patient") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = request.nextUrl
  const typeFilter = (searchParams.get("type") ?? "all").toLowerCase()
  const fromMs = parseDayStartUtc(searchParams.get("from"))
  const toMs = parseDayEndUtc(searchParams.get("to"))

  const [clinicalRows, riskRows] = await Promise.all([
    prisma.patientClinicalRecord.findMany({
      where: { patientId: user.id },
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.riskAssessment.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
  ])

  const items: MyRecordItem[] = []

  for (const r of clinicalRows) {
    const summary = safeJsonParse(r.summaryJson)
    const category = clinicalCategory(r.type)
    items.push({
      compositeId: `cr:${r.id}`,
      kind: "clinical_record",
      category,
      clinicalType: r.type,
      title: r.title,
      subtitle: clinicalSubtitle(r.type, summary),
      createdAt: r.createdAt.toISOString(),
      detail: boundDetail({
        type: r.type,
        title: r.title,
        summary,
        createdAt: r.createdAt.toISOString(),
      }),
    })
  }

  for (const r of riskRows) {
    const output = safeJsonParse(r.outputJson)
    items.push({
      compositeId: `ra:${r.id}`,
      kind: "risk_assessment",
      category: "risk",
      title: "Questionnaire risk run",
      subtitle: riskSubtitle(output),
      createdAt: r.createdAt.toISOString(),
      detail: boundDetail({
        input: safeJsonParse(r.inputJson),
        output,
        createdAt: r.createdAt.toISOString(),
      }),
    })
  }

  const pu = getPatientScanUploadDelegate(prisma)
  let scanArtifactsUnavailable = false
  if (pu) {
    const uploads = (await pu.findMany({
      where: { patientId: user.id },
      orderBy: { createdAt: "desc" },
      take: 200,
    })) as {
      id: string
      mimeType: string
      originalFileName: string | null
      byteLength: number
      createdAt: Date
    }[]

    for (const u of uploads) {
      const name = u.originalFileName ?? "Scan image"
      const mb = (u.byteLength / (1024 * 1024)).toFixed(2)
      items.push({
        compositeId: `su:${u.id}`,
        kind: "scan_upload",
        category: "imaging",
        title: "Archived scan image",
        subtitle: `${name} · ${mb} MB · ${u.mimeType}`,
        createdAt: u.createdAt.toISOString(),
        detail: boundDetail({
          artifactId: u.id,
          mimeType: u.mimeType,
          originalFileName: u.originalFileName,
          byteLength: u.byteLength,
          createdAt: u.createdAt.toISOString(),
        }),
      })
    }
  } else {
    scanArtifactsUnavailable = true
  }

  items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  let filtered = items
  if (typeFilter === "imaging") filtered = items.filter((i) => i.category === "imaging")
  else if (typeFilter === "risk") filtered = items.filter((i) => i.category === "risk")
  else if (typeFilter === "consult") filtered = items.filter((i) => i.category === "consult")
  else if (typeFilter !== "all") {
    return NextResponse.json({ error: "Invalid type filter (use all, imaging, risk, consult)" }, { status: 400 })
  }

  if (fromMs !== null) {
    filtered = filtered.filter((i) => new Date(i.createdAt).getTime() >= fromMs)
  }
  if (toMs !== null) {
    filtered = filtered.filter((i) => new Date(i.createdAt).getTime() <= toMs)
  }

  return NextResponse.json({
    items: filtered,
    meta: { scanArtifactsUnavailable },
  })
}
