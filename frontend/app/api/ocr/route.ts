import { type NextRequest, NextResponse } from "next/server"

// Simulated AI OCR and Document Analysis
// In production, this would integrate with actual AI services like Google Cloud Vision, Azure AI, or OpenAI GPT-4 Vision

interface ExtractedData {
  age?: string
  bmi?: string
  familyHistory?: string
  smoker?: string
  brca?: string
  hormoneTherapy?: string
  menopauseAge?: string
  pregnancies?: string
  patientName?: string
  reportDate?: string
  reportType?: string
}

// Medical report keyword patterns for data extraction
const extractPatientData = (reportText: string): ExtractedData => {
  const data: ExtractedData = {}
  const text = reportText.toLowerCase()

  // Extract Age - look for patterns like "age: 45", "45 years old", "dob: 1978" etc
  const agePatterns = [
    /age[:\s]+(\d{2,3})/i,
    /(\d{2,3})\s*(?:years?\s*old|yrs?)/i,
    /patient\s*age[:\s]+(\d{2,3})/i,
  ]
  for (const pattern of agePatterns) {
    const match = reportText.match(pattern)
    if (match) {
      const age = parseInt(match[1])
      if (age >= 18 && age <= 120) {
        data.age = age.toString()
        break
      }
    }
  }

  // Extract BMI
  const bmiPatterns = [
    /bmi[:\s]+(\d{2}\.?\d*)/i,
    /body\s*mass\s*index[:\s]+(\d{2}\.?\d*)/i,
  ]
  for (const pattern of bmiPatterns) {
    const match = reportText.match(pattern)
    if (match) {
      const bmi = parseFloat(match[1])
      if (bmi >= 10 && bmi <= 60) {
        data.bmi = bmi.toString()
        break
      }
    }
  }

  // Extract Family History
  if (text.includes("family history") || text.includes("familial")) {
    if (text.includes("positive") || text.includes("yes") || text.includes("present") || 
        text.includes("mother") || text.includes("sister") || text.includes("grandmother")) {
      data.familyHistory = "yes"
    } else if (text.includes("negative") || text.includes("no") || text.includes("absent") || text.includes("none")) {
      data.familyHistory = "no"
    }
  }

  // Extract Smoking Status
  if (text.includes("smok") || text.includes("tobacco") || text.includes("cigarette")) {
    if (text.includes("non-smoker") || text.includes("non smoker") || text.includes("never smoked") || 
        text.includes("no smoking") || text.includes("tobacco: no")) {
      data.smoker = "no"
    } else if (text.includes("smoker") || text.includes("smoking: yes") || text.includes("tobacco: yes") ||
               text.includes("current smoker") || text.includes("pack")) {
      data.smoker = "yes"
    }
  }

  // Extract BRCA Status
  if (text.includes("brca")) {
    if (text.includes("brca1") && (text.includes("positive") || text.includes("+"))) {
      data.brca = "brca1"
    } else if (text.includes("brca2") && (text.includes("positive") || text.includes("+"))) {
      data.brca = "brca2"
    } else if (text.includes("negative") || text.includes("-")) {
      data.brca = "negative"
    } else {
      data.brca = "unknown"
    }
  }

  // Extract Hormone Therapy
  if (text.includes("hormone") || text.includes("hrt") || text.includes("estrogen") || text.includes("progesterone")) {
    if (text.includes("current") || text.includes("receiving") || text.includes("yes") || text.includes("on hrt")) {
      data.hormoneTherapy = "yes"
    } else if (text.includes("no") || text.includes("not") || text.includes("never")) {
      data.hormoneTherapy = "no"
    }
  }

  // Extract Menopause Age
  const menopausePatterns = [
    /menopause[:\s]+(\d{2})/i,
    /menopausal\s*age[:\s]+(\d{2})/i,
    /menopause\s*at\s*(\d{2})/i,
  ]
  for (const pattern of menopausePatterns) {
    const match = reportText.match(pattern)
    if (match) {
      const age = parseInt(match[1])
      if (age >= 40 && age <= 60) {
        data.menopauseAge = age.toString()
        break
      }
    }
  }

  // Extract Pregnancies
  const pregnancyPatterns = [
    /pregnancies[:\s]+(\d+)/i,
    /gravida[:\s]+(\d+)/i,
    /g(\d+)p\d+/i,
    /(\d+)\s*pregnanc/i,
  ]
  for (const pattern of pregnancyPatterns) {
    const match = reportText.match(pattern)
    if (match) {
      const num = parseInt(match[1])
      if (num >= 0 && num <= 20) {
        data.pregnancies = num.toString()
        break
      }
    }
  }

  // Extract Report Type
  if (text.includes("mammogram") || text.includes("mammography")) {
    data.reportType = "Mammography Report"
  } else if (text.includes("pathology") || text.includes("biopsy")) {
    data.reportType = "Pathology Report"
  } else if (text.includes("genetic") || text.includes("brca")) {
    data.reportType = "Genetic Test Report"
  } else if (text.includes("mri") || text.includes("magnetic resonance")) {
    data.reportType = "MRI Report"
  } else if (text.includes("ultrasound") || text.includes("sonography")) {
    data.reportType = "Ultrasound Report"
  } else {
    data.reportType = "Medical Report"
  }

  return data
}

// Simulated OCR text extraction from different file types
const simulateOCRExtraction = async (fileType: string): Promise<string> => {
  // In production, this would use actual OCR APIs
  // For demo purposes, we return sample medical report text
  
  const sampleReports = [
    `
    BREAST SCREENING REPORT
    Patient Information:
    Age: 52 years old
    BMI: 27.3
    
    Clinical History:
    - Family History: Mother diagnosed with breast cancer at age 58 (Positive)
    - Smoking Status: Non-smoker
    - Hormone Replacement Therapy: No
    - Menopause Age: 49
    - Pregnancies: 2 (G2P2)
    
    Genetic Testing:
    BRCA1/BRCA2: Negative
    
    Findings:
    Bilateral mammography performed with standard views.
    `,
    `
    GENETIC COUNSELING REPORT
    
    Patient Age: 45
    Body Mass Index (BMI): 31.2
    
    Family History Assessment:
    - First-degree relative with breast cancer: Yes
    - Maternal grandmother: Breast cancer at 62
    
    Lifestyle Factors:
    - Tobacco Use: Never smoked
    - Alcohol: Occasional
    
    Reproductive History:
    - Gravida: 3 (G3P2)
    - Menopausal Status: Pre-menopausal
    
    BRCA Testing Results:
    BRCA1: Negative
    BRCA2: Positive (pathogenic variant detected)
    
    Hormone Therapy: Currently on HRT - Yes
    `,
    `
    COMPREHENSIVE BREAST HEALTH ASSESSMENT
    
    Demographics:
    - Patient Age: 38 years
    - BMI: 24.5
    
    Risk Factor Analysis:
    
    1. Family History: No family history of breast cancer
    2. Smoking: Non-smoker
    3. BRCA Status: Not tested (Unknown)
    4. Hormone Therapy: No
    5. Menopause: Not applicable (pre-menopausal)
    6. Number of Pregnancies: 1
    
    Clinical Notes:
    Low risk profile based on current assessment.
    `,
  ]

  // Randomly select a sample report for demo
  const randomIndex = Math.floor(Math.random() * sampleReports.length)
  return sampleReports[randomIndex]
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 })
    }

    // Validate file type
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/jpg",
      "application/dicom",
    ]
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf("."))
    const allowedExtensions = [".pdf", ".jpg", ".jpeg", ".png", ".dcm"]

    if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
      return NextResponse.json(
        { error: "Invalid file type. Please upload a PDF or image of your medical report." },
        { status: 400 }
      )
    }

    // Simulate processing delay (in production, this would be actual OCR processing time)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Simulate OCR extraction
    const extractedText = await simulateOCRExtraction(file.type)

    // Extract structured data from OCR text
    const extractedData = extractPatientData(extractedText)

    // Calculate confidence score based on how many fields were extracted
    const fieldsExtracted = Object.keys(extractedData).filter(
      (key) => extractedData[key as keyof ExtractedData] !== undefined
    ).length
    const confidenceScore = Math.min(95, 60 + fieldsExtracted * 5)

    return NextResponse.json({
      success: true,
      extractedData,
      reportType: extractedData.reportType || "Medical Report",
      confidenceScore,
      fieldsExtracted,
      message: `Successfully extracted ${fieldsExtracted} fields from your medical report.`,
    })
  } catch (error) {
    console.error("OCR processing error:", error)
    return NextResponse.json(
      { error: "Failed to process the medical report. Please try again." },
      { status: 500 }
    )
  }
}
