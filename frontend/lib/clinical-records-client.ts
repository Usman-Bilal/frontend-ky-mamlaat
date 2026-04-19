export type ClinicalRecordTypeClient = "scan_result" | "scan_ai_consult" | "medical_report_consult"

export async function postClinicalRecord(input: {
  type: ClinicalRecordTypeClient
  title: string
  summary: unknown
}): Promise<boolean> {
  try {
    const res = await fetch("/api/patient/clinical-records", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: input.type, title: input.title, summary: input.summary }),
    })
    return res.ok
  } catch {
    return false
  }
}
