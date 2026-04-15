// Client-side authentication utilities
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
export const USERS_STORAGE_KEY = "breastcancer_users"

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

export function getAllUsers(): User[] {
  if (typeof window === "undefined") return []
  const usersJson = localStorage.getItem(USERS_STORAGE_KEY)
  return usersJson ? JSON.parse(usersJson) : []
}

export function saveUser(user: User) {
  const users = getAllUsers()
  const existingIndex = users.findIndex((u) => u.email === user.email)

  if (existingIndex >= 0) {
    users[existingIndex] = user
  } else {
    users.push(user)
  }

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

export function findUserByEmail(email: string): User | null {
  const users = getAllUsers()
  return users.find((u) => u.email === email) || null
}

export function logout() {
  setCurrentUser(null)
}
