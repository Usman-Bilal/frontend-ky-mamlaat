/** Min top-class confidence (%) required to show pathology labels and allow imaging consult. */
export const IMAGING_CONFIDENCE_THRESHOLD_PCT = 75

export function normalizeImagingValidation(data: {
  confidence: number
  imaging_validated?: boolean
}): boolean {
  if (typeof data.imaging_validated === "boolean") return data.imaging_validated
  return data.confidence >= IMAGING_CONFIDENCE_THRESHOLD_PCT
}
