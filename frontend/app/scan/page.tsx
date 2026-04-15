"use client"

import { useCallback, useState } from "react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Upload, Sparkles, AlertTriangle, Loader2, ImageIcon, X, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

type ProbabilityRow = {
  class: string
  label: string
  probability: number
}

type ScanResult = {
  class: string
  class_label: string
  category: string
  index: number
  confidence: number
  probabilities: ProbabilityRow[]
  mock_mode?: boolean
}

const ACCEPT = "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"

export default function ScanPage() {
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<ScanResult | null>(null)

  const resetPreview = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const onPickFile = useCallback(
    (f: File | null) => {
      resetPreview()
      setResult(null)
      setError(null)
      if (!f) {
        setFile(null)
        setPreviewUrl(null)
        return
      }
      if (!f.type.startsWith("image/")) {
        setError("Please choose an image file (JPEG, PNG, or WebP).")
        setFile(null)
        setPreviewUrl(null)
        return
      }
      setFile(f)
      setPreviewUrl(URL.createObjectURL(f))
    },
    [resetPreview],
  )

  const onPredict = async () => {
    if (!file) return
    setLoading(true)
    setError(null)
    try {
      const body = new FormData()
      body.append("file", file)
      const res = await fetch("/api/scan", { method: "POST", body })
      const json = await res.json()
      if (!res.ok) {
        setError(typeof json.error === "string" ? json.error : "Prediction failed.")
        setResult(null)
        return
      }
      setResult(json as ScanResult)
    } catch {
      setError("Network error. Check your connection and try again.")
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  const onReset = useCallback(() => {
    resetPreview()
    setFile(null)
    setPreviewUrl(null)
    setResult(null)
    setError(null)
  }, [resetPreview])

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragActive(false)
      const f = e.dataTransfer.files?.[0]
      if (f) onPickFile(f)
    },
    [onPickFile],
  )

  const malignant = result?.category === "Malignant"

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-teal-950 text-slate-100">
      <Navigation />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-10 md:pt-14">
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm text-teal-200">
            <Sparkles className="h-4 w-4" aria-hidden />
            Deep learning + quantum-inspired layer
          </div>
          <h1 className="bg-gradient-to-r from-white via-teal-100 to-teal-300 bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl">
            Breast scan classification
          </h1>
          <p className="mt-3 max-w-xl mx-auto text-slate-400 text-base md:text-lg">
            Upload a mammogram or breast imaging study. Our ResNet-based model returns the predicted lesion class and
            benign vs malignant category.
          </p>
        </div>

        <Alert className="mb-8 border-amber-500/40 bg-amber-950/40 text-amber-100">
          <AlertTriangle className="h-4 w-4 text-amber-400" />
          <AlertTitle>Medical disclaimer</AlertTitle>
          <AlertDescription className="text-amber-200/90">
            This tool is for research and education only. It does not replace clinical diagnosis. Always follow your
            physician&apos;s guidance.
          </AlertDescription>
        </Alert>

        <div className="grid gap-8 md:grid-cols-5">
          <Card className="border-slate-700/80 bg-slate-900/60 shadow-xl backdrop-blur md:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg text-white flex items-center gap-2">
                <Upload className="h-5 w-5 text-teal-400" />
                Upload scan
              </CardTitle>
              <CardDescription className="text-slate-400">
                Drag and drop or browse. JPEG, PNG, or WebP.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <label
                htmlFor="scan-input"
                onDragEnter={(e) => {
                  e.preventDefault()
                  setDragActive(true)
                }}
                onDragLeave={(e) => {
                  e.preventDefault()
                  setDragActive(false)
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDrop}
                className={cn(
                  "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 transition-colors",
                  dragActive
                    ? "border-teal-400 bg-teal-500/10"
                    : "border-slate-600 bg-slate-800/40 hover:border-teal-500/50 hover:bg-slate-800/60",
                )}
              >
                <input
                  id="scan-input"
                  type="file"
                  accept={ACCEPT}
                  className="sr-only"
                  onChange={(e) => onPickFile(e.target.files?.[0] ?? null)}
                />
                <ImageIcon className="mb-3 h-10 w-10 text-slate-500" aria-hidden />
                <span className="text-sm font-medium text-slate-300">Drop image here or click to browse</span>
              </label>

              {previewUrl && (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-700 bg-black/40 group">
                  <Image src={previewUrl} alt="Uploaded scan preview" fill className="object-contain" unoptimized />
                  <button
                    onClick={onReset}
                    className="absolute top-2 right-2 p-2 bg-red-600/90 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove image"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <Button
                type="button"
                size="lg"
                className="w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white hover:from-teal-500 hover:to-teal-600"
                disabled={!file || loading}
                onClick={onPredict}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing…
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Run prediction
                  </>
                )}
              </Button>

              {error && (
                <div className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                  <AlertTriangle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-red-200 font-medium mb-1">Error</p>
                    <p className="text-sm text-red-300">{error}</p>
                  </div>
                  <button
                    onClick={() => setError(null)}
                    className="text-red-400 hover:text-red-300"
                    aria-label="Dismiss error"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-slate-700/80 bg-slate-900/60 shadow-xl backdrop-blur md:col-span-3">
            <CardHeader>
              <CardTitle className="text-lg text-white">Results</CardTitle>
              <CardDescription className="text-slate-400">
                Predicted class and probability distribution across all categories.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!result ? (
                <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-slate-700 bg-slate-800/30 p-8 text-center text-slate-500">
                  <Sparkles className="h-10 w-10 opacity-40" />
                  <p className="max-w-xs text-sm">Upload a scan and run prediction to see the model output here.</p>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center justify-between">
                    {result.mock_mode && (
                      <p className="text-xs text-amber-200/80 flex items-center gap-1.5">
                        <AlertTriangle className="h-3 w-3" />
                        Demo mode: backend is using mock predictions (no weights loaded).
                      </p>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onReset}
                      className="ml-auto text-slate-400 hover:text-white"
                    >
                      <RotateCcw className="mr-2 h-4 w-4" />
                      New scan
                    </Button>
                  </div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500">Predicted category</p>
                      <Badge
                        className={cn(
                          "mt-2 px-3 py-1 text-sm font-semibold",
                          malignant
                            ? "bg-rose-600/90 text-white hover:bg-rose-600"
                            : "bg-emerald-600/90 text-white hover:bg-emerald-600",
                        )}
                      >
                        {result.category}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-wider text-slate-500">Fine-grained class</p>
                      <p className="mt-2 text-xl font-semibold text-white">{result.class_label}</p>
                      <p className="text-sm text-teal-300/90">{result.confidence}% model confidence</p>
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                      All class probabilities
                    </p>
                    <ul className="space-y-3">
                      {result.probabilities.map((row) => (
                        <li key={row.class}>
                          <div className="mb-1 flex justify-between text-sm">
                            <span className="text-slate-300">{row.label}</span>
                            <span className="tabular-nums text-slate-400">{row.probability}%</span>
                          </div>
                          <Progress
                            value={row.probability}
                            className={cn(
                              "h-2 bg-slate-800",
                              row.class === result.class ? "opacity-100" : "opacity-70",
                            )}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
