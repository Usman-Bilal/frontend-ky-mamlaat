import { type NextRequest, NextResponse } from "next/server"
import { normalizeImagingValidation } from "@/lib/scan-imaging-gate"

const SCAN_API_URL = (process.env.SCAN_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "")

export async function POST(request: NextRequest) {
  try {
    const incoming = await request.formData()
    const file = incoming.get("file")

    if (!file || !(file instanceof Blob) || file.size === 0) {
      return NextResponse.json({ error: "Please upload an image file." }, { status: 400 })
    }

    const forward = new FormData()
    const filename = file instanceof File && file.name ? file.name : "scan.jpg"
    forward.append("file", file, filename)

    const res = await fetch(`${SCAN_API_URL}/predict`, {
      method: "POST",
      body: forward,
    })

    if (!res.ok) {
      const text = await res.text()
      console.error("Scan backend error:", res.status, text)
      return NextResponse.json(
        {
          error: "The classification service returned an error. Is the backend running on port 8000?",
          detail: text.slice(0, 200),
        },
        { status: 502 },
      )
    }

    const data = (await res.json()) as {
      confidence?: number
      imaging_validated?: boolean
      [key: string]: unknown
    }
    const conf = typeof data.confidence === "number" ? data.confidence : 0
    const imaging_validated = normalizeImagingValidation({ confidence: conf, imaging_validated: data.imaging_validated })
    return NextResponse.json({ ...data, confidence: conf, imaging_validated })
  } catch (e) {
    console.error("Scan proxy error:", e)
    return NextResponse.json(
      {
        error: "Could not reach the scan classifier. Start the backend with: npm run dev:backend",
      },
      { status: 503 },
    )
  }
}
