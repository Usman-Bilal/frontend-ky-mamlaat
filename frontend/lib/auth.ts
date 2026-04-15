// Client-side session (user payload comes from API after SQLite-backed auth)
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
}

export const AUTH_STORAGE_KEY = "breastcancer_auth_user"

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const userJson = localStorage.getItem(AUTH_STORAGE_KEY)
  return userJson ? JSON.parse(userJson) : null
}

export function setCurrentUser(user: User | null) {
  if (typeof window === "undefined") return
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }
}

export function logout() {
  setCurrentUser(null)
}
