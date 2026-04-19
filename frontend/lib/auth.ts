// Client-side session (user payload comes from API after SQLite-backed auth)
export interface HealthcareProfilePublic {
  specialty: string
  hospital: string
  experienceYears: number
  fee: number
  rating: number
  bio?: string
  address?: string
  languages: string[]
  qualifications: string[]
  schedule: { day: string; slots: string[] }[]
  available: boolean
  nextSlotNote?: string | null
}

export interface User {
  id: string
  email: string
  name: string
  role: "patient" | "healthcare"
  dateOfBirth?: string
  gender?: string
  phone?: string
  address?: string
  medicalHistory?: string[]
  createdAt: string
  healthcareProfile?: HealthcareProfilePublic
}

export const AUTH_STORAGE_KEY = "breastcancer_auth_user"

function clearLegacyLocalStorage() {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY)
  } catch {
    // ignore private mode / quota
  }
}

/** Session is tab-scoped (sessionStorage). Closing the browser ends the session; user signs in again next visit. */
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  clearLegacyLocalStorage()
  const userJson = sessionStorage.getItem(AUTH_STORAGE_KEY)
  return userJson ? JSON.parse(userJson) : null
}

export function setCurrentUser(user: User | null) {
  if (typeof window === "undefined") return
  clearLegacyLocalStorage()
  if (user) {
    sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  } else {
    sessionStorage.removeItem(AUTH_STORAGE_KEY)
  }
}

export function logout() {
  setCurrentUser(null)
}
