/** Shared types for `GET /api/patient/my-records` and the My records UI. */

export type MyRecordCategory = "imaging" | "risk" | "consult"

export type MyRecordKind = "clinical_record" | "scan_upload" | "risk_assessment"

export type MyRecordItem = {
  compositeId: string
  kind: MyRecordKind
  category: MyRecordCategory
  clinicalType?: string
  title: string
  subtitle: string | null
  createdAt: string
  detail: unknown
}

export type MyRecordsResponse = {
  items: MyRecordItem[]
  meta: { scanArtifactsUnavailable: boolean }
}
