"use client"

import type React from "react"
import { useState } from "react"
import { Upload, Send, FileText, CheckCircle, Loader2, Sparkles, AlertCircle } from "lucide-react"

interface FormData {
  age: string
  bmi: string
  familyHistory: string
  smoker: string
  brca: string
  hormoneTherapy: string
  menopauseAge: string
  pregnancies: string
  fileUpload?: File
}

interface PredictionFormProps {
  onPredict: (data: FormData) => void
  loading: boolean
}

export function PredictionForm({ onPredict, loading }: PredictionFormProps) {
  const [formData, setFormData] = useState<FormData>({
    age: "",
    bmi: "",
    familyHistory: "",
    smoker: "",
    brca: "",
    hormoneTherapy: "",
    menopauseAge: "",
    pregnancies: "",
  })

  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string>("")
  const [isProcessingOCR, setIsProcessingOCR] = useState(false)
  const [ocrSuccess, setOcrSuccess] = useState(false)
  const [ocrMessage, setOcrMessage] = useState("")
  const [extractedFields, setExtractedFields] = useState<string[]>([])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const processFileWithOCR = async (file: File) => {
    setIsProcessingOCR(true)
    setOcrSuccess(false)
    setOcrMessage("")
    setExtractedFields([])

    try {
      const formDataToSend = new FormData()
      formDataToSend.append("file", file)

      const response = await fetch("/api/ocr", {
        method: "POST",
        body: formDataToSend,
      })

      const result = await response.json()

      if (response.ok && result.success) {
        // Auto-fill form with extracted data
        const extracted = result.extractedData
        const filledFields: string[] = []

        setFormData((prev) => {
          const newData = { ...prev }

          if (extracted.age) {
            newData.age = extracted.age
            filledFields.push("Age")
          }
          if (extracted.bmi) {
            newData.bmi = extracted.bmi
            filledFields.push("BMI")
          }
          if (extracted.familyHistory) {
            newData.familyHistory = extracted.familyHistory
            filledFields.push("Family History")
          }
          if (extracted.smoker) {
            newData.smoker = extracted.smoker
            filledFields.push("Smoking Status")
          }
          if (extracted.brca) {
            newData.brca = extracted.brca
            filledFields.push("BRCA Status")
          }
          if (extracted.hormoneTherapy) {
            newData.hormoneTherapy = extracted.hormoneTherapy
            filledFields.push("Hormone Therapy")
          }
          if (extracted.menopauseAge) {
            newData.menopauseAge = extracted.menopauseAge
            filledFields.push("Menopause Age")
          }
          if (extracted.pregnancies) {
            newData.pregnancies = extracted.pregnancies
            filledFields.push("Pregnancies")
          }

          return newData
        })

        setExtractedFields(filledFields)
        setOcrSuccess(true)
        setOcrMessage(
          `AI extracted ${filledFields.length} fields from your ${result.reportType} with ${result.confidenceScore}% confidence.`
        )
      } else {
        setFileError(result.error || "Failed to process the report. Please fill the form manually.")
      }
    } catch (error) {
      console.error("OCR Error:", error)
      setFileError("Failed to analyze the report. Please fill the form manually.")
    } finally {
      setIsProcessingOCR(false)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Accept PDF and images for medical reports
      const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png",
        "image/jpg",
        "application/dicom",
        "application/x-dicom",
      ]
      const allowedExtensions = [".pdf", ".jpg", ".jpeg", ".png", ".dcm"]
      const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf("."))

      // Check file type and extension
      if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
        setFileError(
          "Please upload your medical report in PDF or image format (JPG, PNG). Videos and other documents are not accepted."
        )
        setUploadedFile(null)
        setOcrSuccess(false)
        e.target.value = ""
        return
      }

      const maxSize = 10 * 1024 * 1024 // 10MB
      const minSize = 5 * 1024 // 5KB

      if (file.size > maxSize) {
        setFileError("File is too large. Medical reports should be under 10MB.")
        setUploadedFile(null)
        setOcrSuccess(false)
        e.target.value = ""
        return
      }

      if (file.size < minSize) {
        setFileError("File is too small. Please upload a valid medical report.")
        setUploadedFile(null)
        setOcrSuccess(false)
        e.target.value = ""
        return
      }

      setUploadedFile(file)
      setFileError("")
      setFormData((prev) => ({
        ...prev,
        fileUpload: file,
      }))

      // Process with AI OCR
      await processFileWithOCR(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!uploadedFile) {
      setFileError("Please upload medical records to proceed with risk assessment")
      return
    }

    onPredict(formData)
  }

  return (
    <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Risk Assessment Form</h2>
          <p className="text-sm text-muted-foreground">Upload your report for automatic data extraction</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* File Upload Section - Now at the top */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-xl p-5 border border-blue-200 dark:border-blue-800">
          <label className="block text-sm font-semibold mb-3 text-foreground">
            Upload Medical Report <span className="text-red-500">*</span>
          </label>

          <div className="mb-3 flex items-start gap-2 text-sm text-blue-700 dark:text-blue-300">
            <Sparkles size={16} className="mt-0.5 flex-shrink-0" />
            <span>
              <strong>AI-Powered:</strong> Upload your report and our AI will automatically extract and fill the form fields for you.
            </span>
          </div>

          <div
            className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
              fileError
                ? "border-red-400 bg-red-50 dark:bg-red-950/20"
                : ocrSuccess
                  ? "border-green-400 bg-green-50 dark:bg-green-950/20"
                  : "border-blue-300 dark:border-blue-700 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-950/20"
            }`}
          >
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.dcm,application/pdf,image/jpeg,image/png,application/dicom"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
              disabled={isProcessingOCR}
            />
            <label
              htmlFor="file-upload"
              className={`cursor-pointer flex flex-col items-center gap-3 ${isProcessingOCR ? "pointer-events-none" : ""}`}
            >
              {isProcessingOCR ? (
                <>
                  <div className="relative">
                    <Loader2 size={40} className="text-blue-500 animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles size={16} className="text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-blue-600">AI Analyzing Report...</div>
                    <div className="text-sm text-muted-foreground">Extracting medical data</div>
                  </div>
                </>
              ) : uploadedFile && ocrSuccess ? (
                <>
                  <CheckCircle size={40} className="text-green-500" />
                  <div>
                    <div className="font-semibold text-green-600">{uploadedFile.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB - Click to replace
                    </div>
                  </div>
                </>
              ) : uploadedFile ? (
                <>
                  <FileText size={40} className="text-blue-500" />
                  <div>
                    <div className="font-medium text-foreground">{uploadedFile.name}</div>
                    <div className="text-sm text-muted-foreground">Click to replace</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-full">
                    <Upload size={28} className="text-blue-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Click to upload your medical report</div>
                    <div className="text-sm text-muted-foreground">PDF or Image format (JPG, PNG) - Max 10MB</div>
                  </div>
                </>
              )}
            </label>
          </div>

          {fileError && (
            <div className="mt-3 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-2">
              <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-red-600 dark:text-red-400">{fileError}</p>
            </div>
          )}

          {ocrSuccess && (
            <div className="mt-3 p-3 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-start gap-2">
                <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-green-700 dark:text-green-400 font-medium">{ocrMessage}</p>
                  {extractedFields.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {extractedFields.map((field) => (
                        <span
                          key={field}
                          className="px-2 py-0.5 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 rounded text-xs font-medium"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            <span>Patient Information</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Age <span className="text-red-500">*</span>
                {extractedFields.includes("Age") && (
                  <span className="ml-2 text-xs text-green-600 font-normal">(Auto-filled)</span>
                )}
              </label>
              <input
                type="number"
                name="age"
                min="18"
                max="120"
                value={formData.age}
                onChange={handleInputChange}
                required
                className={`w-full px-4 py-2.5 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground text-foreground ${
                  extractedFields.includes("Age") ? "border-green-400 bg-green-50/50 dark:bg-green-950/20" : "border-border"
                }`}
                placeholder="Enter your age"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                BMI <span className="text-red-500">*</span>
                {extractedFields.includes("BMI") && (
                  <span className="ml-2 text-xs text-green-600 font-normal">(Auto-filled)</span>
                )}
              </label>
              <input
                type="number"
                name="bmi"
                step="0.1"
                min="10"
                max="60"
                value={formData.bmi}
                onChange={handleInputChange}
                required
                className={`w-full px-4 py-2.5 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground text-foreground ${
                  extractedFields.includes("BMI") ? "border-green-400 bg-green-50/50 dark:bg-green-950/20" : "border-border"
                }`}
                placeholder="Enter your BMI"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Menopause Age
                {extractedFields.includes("Menopause Age") && (
                  <span className="ml-2 text-xs text-green-600 font-normal">(Auto-filled)</span>
                )}
              </label>
              <input
                type="number"
                name="menopauseAge"
                min="40"
                max="60"
                value={formData.menopauseAge}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground text-foreground ${
                  extractedFields.includes("Menopause Age") ? "border-green-400 bg-green-50/50 dark:bg-green-950/20" : "border-border"
                }`}
                placeholder="Enter menopause age"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Number of Pregnancies
                {extractedFields.includes("Pregnancies") && (
                  <span className="ml-2 text-xs text-green-600 font-normal">(Auto-filled)</span>
                )}
              </label>
              <input
                type="number"
                name="pregnancies"
                min="0"
                max="20"
                value={formData.pregnancies}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground text-foreground ${
                  extractedFields.includes("Pregnancies") ? "border-green-400 bg-green-50/50 dark:bg-green-950/20" : "border-border"
                }`}
                placeholder="Enter number of pregnancies"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            <span>Medical History</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Family History of Breast Cancer
                {extractedFields.includes("Family History") && (
                  <span className="ml-2 text-xs text-green-600 font-normal">(Auto-filled)</span>
                )}
              </label>
              <select
                name="familyHistory"
                value={formData.familyHistory}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring text-foreground ${
                  extractedFields.includes("Family History") ? "border-green-400 bg-green-50/50 dark:bg-green-950/20" : "border-border"
                }`}
              >
                <option value="" disabled className="text-muted-foreground">
                  Select option
                </option>
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Smoker
                {extractedFields.includes("Smoking Status") && (
                  <span className="ml-2 text-xs text-green-600 font-normal">(Auto-filled)</span>
                )}
              </label>
              <select
                name="smoker"
                value={formData.smoker}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring text-foreground ${
                  extractedFields.includes("Smoking Status") ? "border-green-400 bg-green-50/50 dark:bg-green-950/20" : "border-border"
                }`}
              >
                <option value="" disabled className="text-muted-foreground">
                  Select yes or no
                </option>
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                BRCA Gene Mutation
                {extractedFields.includes("BRCA Status") && (
                  <span className="ml-2 text-xs text-green-600 font-normal">(Auto-filled)</span>
                )}
              </label>
              <select
                name="brca"
                value={formData.brca}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring text-foreground ${
                  extractedFields.includes("BRCA Status") ? "border-green-400 bg-green-50/50 dark:bg-green-950/20" : "border-border"
                }`}
              >
                <option value="" disabled className="text-muted-foreground">
                  Select status
                </option>
                <option value="unknown">Unknown</option>
                <option value="negative">Negative</option>
                <option value="brca1">BRCA1 Positive</option>
                <option value="brca2">BRCA2 Positive</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Hormone Replacement Therapy
                {extractedFields.includes("Hormone Therapy") && (
                  <span className="ml-2 text-xs text-green-600 font-normal">(Auto-filled)</span>
                )}
              </label>
              <select
                name="hormoneTherapy"
                value={formData.hormoneTherapy}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring text-foreground ${
                  extractedFields.includes("Hormone Therapy") ? "border-green-400 bg-green-50/50 dark:bg-green-950/20" : "border-border"
                }`}
              >
                <option value="" disabled className="text-muted-foreground">
                  Select yes or no
                </option>
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || isProcessingOCR}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-3.5 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Send size={20} />
              Get Risk Assessment
            </>
          )}
        </button>
      </form>
    </div>
  )
}
