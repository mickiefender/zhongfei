const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api"

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials {
  firstName: string
  lastName: string
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  message: string
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
  }
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials {
  firstName: string
  lastName: string
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  message: string
}

// --- User Authentication ---

export async function loginUser(credentials: LoginCredentials): Promise<void> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new ApiError(response.status, error.message || "Login failed")
  }

  const data: AuthResponse = await response.json()
  // Store token in localStorage
  localStorage.setItem("authToken", data.token)
  localStorage.setItem("userEmail", credentials.email)
  console.log("[v0] Login successful, token stored")
}

export async function signupUser(credentials: SignupCredentials): Promise<void> {
  const response = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new ApiError(response.status, error.message || "Signup failed")
  }

  const data: AuthResponse = await response.json()
  // Store token in localStorage
  localStorage.setItem("authToken", data.token)
  localStorage.setItem("userEmail", credentials.email)
  console.log("[v0] Signup successful, token stored")
}

// --- Seller Authentication ---

export interface SellerSignupData {
  storeName: string
  ownerName: string
  email: string
  phone: string
  country: string
  city: string
  address: string
  password: string
}

export async function registerSeller(data: SellerSignupData): Promise<void> {
  const response = await fetch(`${API_URL}/seller/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new ApiError(response.status, error.message || "Seller registration failed")
  }

  const authData: AuthResponse = await response.json()
  // Store token in localStorage for the newly registered seller
  localStorage.setItem("authToken", authData.token)
  localStorage.setItem("userEmail", data.email)
  console.log("[v0] Seller registration successful, token stored")
}

// --- Auth State Management ---

export function logout(): void {
  localStorage.removeItem("authToken")
  localStorage.removeItem("userEmail")
}

export function getAuthToken(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("authToken")
  }
  return null
}

export function getUserEmail(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("userEmail")
  }
  return null
}

// Generic fetch with auth header
export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const token = getAuthToken()
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  }

  if (token) {
    ;(headers as Record<string, string>)["Authorization"] = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    if (response.status === 401) {
      logout()
      if (typeof window !== "undefined") {
        window.location.href = "/auth/login"
      }
    }
    const error = await response.json()
    throw new ApiError(response.status, error.message || "API call failed")
  }

  return response.json()
}
