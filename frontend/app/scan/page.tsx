"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Upload, 
  Sparkles, 
  AlertTriangle, 
  Loader2, 
  ImageIcon, 
  X, 
  RotateCcw,
  CheckCircle2,
  Brain,
  Zap,
  Shield,
  ChevronRight,
  ImageOff
} from "lucide-react"
import { cn } from "@/lib/utils"
import { IMAGING_CONFIDENCE_THRESHOLD_PCT, normalizeImagingValidation } from "@/lib/scan-imaging-gate"
import { ScanAiConsult } from "@/components/scan-ai-consult"
import { SpecialistBookingCta } from "@/components/specialist-booking-cta"
import { getCurrentUser } from "@/lib/auth"
import { postClinicalRecord } from "@/lib/clinical-records-client"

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
  /** True when top-class confidence meets the server threshold; otherwise we hide pathology labels. */
  imaging_validated: boolean
  confidence_threshold?: number
  probabilities: ProbabilityRow[]
  mock_mode?: boolean
}

const ACCEPT = "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"

export default function ScanPage() {
  const router = useRouter()
  const [user, setUser] = useState<ReturnType<typeof getCurrentUser>>(null)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.replace("/signin")
      return
    }
    if (currentUser.role === "healthcare") {
      router.replace("/healthcare")
      return
    }
    setUser(currentUser)
  }, [router])

  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<ScanResult | null>(null)
  const [consultResetKey, setConsultResetKey] = useState(0)
  const [imagingConsultDone, setImagingConsultDone] = useState(false)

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
      const res = await fetch("/api/scan", { method: "POST", body, credentials: "include" })
      const json = await res.json()
      if (!res.ok) {
        setError(typeof json.error === "string" ? json.error : "Prediction failed.")
        setResult(null)
        return
      }
      const r = {
        ...json,
        confidence: typeof json.confidence === "number" ? json.confidence : 0,
        imaging_validated: normalizeImagingValidation({
          confidence: typeof json.confidence === "number" ? json.confidence : 0,
          imaging_validated: (json as ScanResult).imaging_validated,
        }),
      } as ScanResult
      setResult(r)
      setImagingConsultDone(false)

      let artifactId: string | undefined
      if (file) {
        try {
          const upBody = new FormData()
          upBody.append("file", file)
          const upRes = await fetch("/api/patient/scan-artifact", {
            method: "POST",
            body: upBody,
            credentials: "include",
          })
          const upJson = (await upRes.json().catch(() => ({}))) as { artifactId?: string }
          if (upRes.ok && typeof upJson.artifactId === "string") {
            artifactId = upJson.artifactId
          }
        } catch {
          // still save classification without image
        }
      }

      void postClinicalRecord({
        type: "scan_result",
        title: r.imaging_validated
          ? `Imaging classification: ${r.class_label}`
          : "Imaging: not validated (low model confidence)",
        summary: {
          ...(artifactId ? { artifactId } : {}),
          imaging_validated: r.imaging_validated,
          category: r.category,
          class_label: r.class_label,
          confidence: r.confidence,
          probabilities: r.imaging_validated ? (r.probabilities ?? []).slice(0, 6) : undefined,
          mock_mode: r.mock_mode,
        },
      })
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
    setImagingConsultDone(false)
    setConsultResetKey((k) => k + 1)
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

  const validImaging = result?.imaging_validated === true
  const malignant = validImaging && result?.category === "Malignant"

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-teal-600 via-cyan-600 to-teal-700 py-16 md:py-24">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-2 text-white backdrop-blur-sm">
              <Brain className="h-5 w-5" />
              <span className="text-sm font-medium">AI-Powered Image Classification</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Breast imaging analysis
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-teal-50 md:text-xl">
              Advanced deep learning model trained on thousands of mammogram images to classify lesions with 
              high accuracy. Upload your scan for instant AI-powered analysis.
            </p>
            
            {/* Features Pills */}
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">
                <Zap className="h-4 w-4" />
                <span>Instant Results</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">
                <Shield className="h-4 w-4" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">
                <Sparkles className="h-4 w-4" />
                <span>8-Class Detection</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Medical Disclaimer */}
      <div className="border-b border-amber-200 bg-amber-50">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
            <div>
              <p className="text-sm font-medium text-amber-900">Medical Disclaimer</p>
              <p className="mt-1 text-sm text-amber-800">
                This tool is for research and educational purposes only. Results should not replace professional medical 
                diagnosis. Always consult with qualified healthcare providers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {!result ? (
          // Upload Section
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-3 text-3xl font-bold text-gray-900">Upload Your Scan</h2>
              <p className="text-lg text-gray-600">
                Drag and drop your mammogram or breast imaging study, or click to browse
              </p>
            </div>

            <div className="relative">
              {/* Upload Area */}
              <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-900/5">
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
                    "flex cursor-pointer flex-col items-center justify-center px-6 py-16 transition-all duration-300",
                    dragActive
                      ? "bg-teal-50 ring-2 ring-teal-500 ring-offset-4"
                      : "hover:bg-gray-50",
                    previewUrl && "py-8"
                  )}
                >
                  <input
                    id="scan-input"
                    type="file"
                    accept={ACCEPT}
                    className="sr-only"
                    onChange={(e) => onPickFile(e.target.files?.[0] ?? null)}
                  />
                  
                  {!previewUrl ? (
                    <>
                      <div className="mb-6 rounded-full bg-gradient-to-br from-teal-100 to-cyan-100 p-6">
                        <Upload className="h-12 w-12 text-teal-600" />
                      </div>
                      <h3 className="mb-2 text-xl font-semibold text-gray-900">
                        Drop your scan here
                      </h3>
                      <p className="mb-6 text-sm text-gray-500">
                        or click to browse files • JPEG, PNG, WebP supported
                      </p>
                      <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2">
                        <ImageIcon className="h-4 w-4 text-gray-600" />
                        <span className="text-sm text-gray-600">Max file size: 10MB</span>
                      </div>
                    </>
                  ) : (
                    <div className="w-full">
                      <div className="relative mx-auto aspect-[4/3] max-w-2xl overflow-hidden rounded-xl bg-black/5 ring-1 ring-gray-200">
                        <Image 
                          src={previewUrl} 
                          alt="Uploaded scan preview" 
                          fill 
                          className="object-contain" 
                          unoptimized 
                        />
                        <button
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            onReset()
                          }}
                          className="absolute right-4 top-4 rounded-full bg-red-500 p-2 text-white shadow-lg transition-all hover:bg-red-600 hover:scale-110"
                          aria-label="Remove image"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      
                      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        <span className="font-medium">{file?.name}</span>
                        <span className="text-gray-400">•</span>
                        <span>{((file?.size ?? 0) / 1024 / 1024).toFixed(2)} MB</span>
                      </div>
                    </div>
                  )}
                </label>

                {/* Action Buttons */}
                <div className="border-t border-gray-100 bg-gray-50 p-6">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    {file && !loading && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={onReset}
                        className="flex-1"
                      >
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Clear
                      </Button>
                    )}
                    <Button
                      type="button"
                      size="lg"
                      className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg hover:from-teal-500 hover:to-cyan-500 hover:shadow-xl disabled:opacity-50"
                      disabled={!file || loading}
                      onClick={onPredict}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Analyzing scan...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-5 w-5" />
                          Analyze with AI
                          <ChevronRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-6 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="overflow-hidden rounded-xl border border-red-200 bg-red-50">
                    <div className="flex items-start gap-3 p-4">
                      <div className="rounded-full bg-red-100 p-2">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-red-900">Analysis Failed</p>
                        <p className="mt-1 text-sm text-red-700">{error}</p>
                      </div>
                      <button
                        onClick={() => setError(null)}
                        className="text-red-400 transition-colors hover:text-red-600"
                        aria-label="Dismiss error"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* How it works */}
              <div className="mt-12 grid gap-6 sm:grid-cols-3">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                    <Upload className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-semibold text-gray-900">1. Upload</h3>
                  <p className="text-sm text-gray-600">Drop your mammogram or breast scan image</p>
                </div>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                    <Brain className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-semibold text-gray-900">2. Analyze</h3>
                  <p className="text-sm text-gray-600">AI model processes with ResNet + Quantum layer</p>
                </div>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-semibold text-gray-900">3. Results</h3>
                  <p className="text-sm text-gray-600">Get detailed classification in seconds</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Results Section
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-teal-600">
                  {validImaging ? "Step 1 · Prediction" : "Step 1 · Validation"}
                </p>
                <h2 className="text-3xl font-bold text-gray-900">
                  {validImaging ? "Analysis complete" : "Image not validated for breast imaging"}
                </h2>
                <p className="mt-1 text-gray-600">
                  {validImaging
                    ? "Classifier output for your image"
                    : "The model’s confidence in this image is too low to show a tissue class"}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={onReset}
                className="gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                New Scan
              </Button>
            </div>

            {result.mock_mode && (
              <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-center gap-2 text-amber-800">
                  <AlertTriangle className="h-5 w-5" />
                  <span className="text-sm font-medium">
                    Demo Mode Active - Using simulated predictions (model weights not loaded)
                  </span>
                </div>
              </div>
            )}

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main Result Card */}
              <div className="lg:col-span-2">
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-900/5">
                  {validImaging ? (
                    <>
                      <div
                        className={cn(
                          "p-8",
                          malignant
                            ? "bg-gradient-to-br from-rose-50 to-red-50"
                            : "bg-gradient-to-br from-emerald-50 to-green-50",
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-600">Classification Result</p>
                            <h3 className="mt-2 text-4xl font-bold text-gray-900">{result.class_label}</h3>
                            <Badge
                              className={cn(
                                "mt-4 px-4 py-1.5 text-base font-semibold",
                                malignant
                                  ? "bg-rose-600 text-white hover:bg-rose-700"
                                  : "bg-emerald-600 text-white hover:bg-emerald-700",
                              )}
                            >
                              {result.category}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-gray-600">Confidence</p>
                            <p className="mt-2 text-5xl font-bold text-gray-900">{result.confidence}%</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-8">
                        <h4 className="mb-6 text-lg font-semibold text-gray-900">All Class Probabilities</h4>
                        <div className="space-y-4">
                          {result.probabilities.map((row, idx) => (
                            <div
                              key={row.class}
                              className="group"
                              style={{ animationDelay: `${idx * 50}ms` }}
                            >
                              <div className="mb-2 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  {row.class === result.class && (
                                    <CheckCircle2 className="h-5 w-5 text-teal-600" />
                                  )}
                                  <span
                                    className={cn(
                                      "text-sm font-medium",
                                      row.class === result.class ? "text-gray-900" : "text-gray-600",
                                    )}
                                  >
                                    {row.label}
                                  </span>
                                </div>
                                <span
                                  className={cn(
                                    "text-sm font-semibold tabular-nums",
                                    row.class === result.class ? "text-teal-600" : "text-gray-500",
                                  )}
                                >
                                  {row.probability}%
                                </span>
                              </div>
                              <div className="relative h-2 overflow-hidden rounded-full bg-gray-100">
                                <div
                                  className={cn(
                                    "h-full rounded-full transition-all duration-1000",
                                    row.class === result.class
                                      ? "bg-gradient-to-r from-teal-500 to-cyan-500"
                                      : "bg-gray-300",
                                  )}
                                  style={{
                                    width: `${row.probability}%`,
                                    transitionDelay: `${idx * 50}ms`,
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="border-b border-amber-100/80 bg-gradient-to-br from-slate-50 via-teal-50/30 to-amber-50/40 p-8 dark:from-slate-900/40 dark:via-slate-900/20 dark:to-amber-950/20">
                      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex flex-1 gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-100/90 text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-800/50">
                            <ImageOff className="h-7 w-7" />
                          </div>
                          <div>
                            <p className="text-sm font-medium uppercase tracking-wide text-teal-700 dark:text-teal-300">
                              Could not validate image
                            </p>
                            <h3 className="mt-1 text-2xl font-bold leading-tight text-slate-900 dark:text-white sm:text-3xl">
                              We couldn&apos;t validate this as breast imaging
                            </h3>
                            <p className="mt-3 max-w-2xl text-slate-700 dark:text-slate-300">
                              Low confidence in the analysis — try a clear mammogram or ultrasound in supported formats
                              (JPEG, PNG, or WebP).
                            </p>
                            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                              If this is a real medical image, try a higher-resolution crop or a less compressed export
                              from your imaging system.
                            </p>
                            <p className="mt-4 text-sm text-slate-500 dark:text-slate-500">
                              Model top-class confidence:{" "}
                              <span className="font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                                {result.confidence}%
                              </span>{" "}
                              (at least {result.confidence_threshold ?? IMAGING_CONFIDENCE_THRESHOLD_PCT}% required to
                              show a tissue class).
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {validImaging && (
                  <div id="scan-consult" className="scroll-mt-24">
                    <ScanAiConsult
                      result={result}
                      resetSignal={consultResetKey}
                      onConsultSuccess={(report) => {
                        setImagingConsultDone(true)
                        void postClinicalRecord({
                          type: "scan_ai_consult",
                          title: "Imaging AI consultation",
                          summary: report,
                        })
                      }}
                    />
                  </div>
                )}

                {validImaging && imagingConsultDone && (
                  <div className="mt-8">
                    <SpecialistBookingCta />
                  </div>
                )}
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                {/* Scan Preview */}
                {previewUrl && (
                  <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-900/5">
                    <div className="p-4">
                      <h4 className="mb-3 font-semibold text-gray-900">Analyzed Scan</h4>
                      <div className="relative aspect-square overflow-hidden rounded-lg bg-black/5">
                        <Image 
                          src={previewUrl} 
                          alt="Analyzed scan" 
                          fill 
                          className="object-contain" 
                          unoptimized 
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Model Info */}
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-900/5">
                  <div className="p-6">
                    <h4 className="mb-4 font-semibold text-gray-900">Model Information</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Architecture</span>
                        <span className="font-medium text-gray-900">ResNet50</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Enhancement</span>
                        <span className="font-medium text-gray-900">Quantum Layer</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Classes</span>
                        <span className="font-medium text-gray-900">8</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Input Size</span>
                        <span className="font-medium text-gray-900">256×256</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Next Steps */}
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 shadow-xl ring-1",
                    validImaging ? "ring-teal-100" : "ring-amber-100/80",
                  )}
                >
                  <div className="p-6">
                    <h4 className="mb-3 font-semibold text-gray-900">Next Steps</h4>
                    {validImaging ? (
                      <>
                        <Button
                          type="button"
                          variant="outline"
                          className="mb-4 w-full border-teal-300 bg-white/80 text-teal-800 hover:bg-teal-50"
                          onClick={() =>
                            document.getElementById("scan-consult")?.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            })
                          }
                        >
                          <Sparkles className="mr-2 h-4 w-4" />
                          Consult with AI
                        </Button>
                        <ol className="list-decimal space-y-2 pl-5 text-sm text-gray-700">
                          <li>Review prediction (step 1).</li>
                          <li>Run AI consultation (step 2).</li>
                          <li>Consult a Medical Specialist when you are ready (step 3).</li>
                        </ol>
                      </>
                    ) : (
                      <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
                        <li>Tap <strong className="font-medium">New Scan</strong> and upload a breast imaging file.</li>
                        <li>Use a clear, well-lit export (avoid screenshots of thumbnails when possible).</li>
                        <li>Once confidence is {IMAGING_CONFIDENCE_THRESHOLD_PCT}% or higher, the tissue class and AI
                          consultation will unlock.</li>
                      </ol>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
