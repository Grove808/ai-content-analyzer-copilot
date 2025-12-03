import { retryAsync, withTimeout, handleApiError, AppError } from "./error-handler"

// API client configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api"
const DEFAULT_TIMEOUT = 30000 // 30 seconds
const MAX_RETRIES = 3

// Rate limiting configuration
interface RateLimitConfig {
  maxRequests: number
  windowMs: number
}

const RATE_LIMIT: RateLimitConfig = {
  maxRequests: 100,
  windowMs: 60000, // 1 minute
}

// Rate limiter state
let requestCount = 0
let windowStart = Date.now()

function checkRateLimit(): boolean {
  const now = Date.now()

  // Reset window if expired
  if (now - windowStart >= RATE_LIMIT.windowMs) {
    requestCount = 0
    windowStart = now
  }

  // Check if limit exceeded
  if (requestCount >= RATE_LIMIT.maxRequests) {
    return false
  }

  requestCount++
  return true
}

// API Response types
export interface ApiResponse<T = unknown> {
  data?: T
  error?: string
  message?: string
  statusCode: number
}

export interface ApiError {
  message: string
  code: string
  statusCode: number
  details?: unknown
}

// HTTP methods
type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

interface RequestOptions {
  method?: HttpMethod
  headers?: Record<string, string>
  body?: unknown
  timeout?: number
  retry?: boolean
  maxRetries?: number
}

// Main API client class
class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
  }

  private async request<T>(endpoint: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    const {
      method = "GET",
      headers = {},
      body,
      timeout = DEFAULT_TIMEOUT,
      retry = true,
      maxRetries = MAX_RETRIES,
    } = options

    // Check rate limit
    if (!checkRateLimit()) {
      throw new AppError("Rate limit exceeded. Please try again later.", "RATE_LIMIT", 429)
    }

    const url = `${this.baseUrl}${endpoint}`

    console.log(`[v0] API Request: ${method} ${url}`)

    const makeRequest = async (): Promise<ApiResponse<T>> => {
      try {
        const fetchOptions: RequestInit = {
          method,
          headers: {
            "Content-Type": "application/json",
            ...headers,
          },
          ...(body && { body: JSON.stringify(body) }),
        }

        const response = await withTimeout(fetch(url, fetchOptions), timeout)

        // Handle non-JSON responses
        const contentType = response.headers.get("content-type")
        const isJson = contentType?.includes("application/json")

        let responseData: ApiResponse<T>

        if (isJson) {
          responseData = await response.json()
        } else {
          const text = await response.text()
          responseData = {
            data: text as T,
            statusCode: response.status,
          }
        }

        // Handle HTTP errors
        if (!response.ok) {
          const errorMessage = responseData.error || responseData.message || "Request failed"
          throw new AppError(errorMessage, this.getErrorCode(response.status), response.status)
        }

        console.log(`[v0] API Response: ${method} ${url} - Success`)

        return {
          ...responseData,
          statusCode: response.status,
        }
      } catch (error) {
        const appError = handleApiError(error)
        console.error(`[v0] API Error: ${method} ${url} -`, appError.message)
        throw appError
      }
    }

    // Use retry logic if enabled
    if (retry) {
      return retryAsync(makeRequest, {
        maxRetries,
        delay: 1000,
        backoff: true,
      })
    }

    return makeRequest()
  }

  private getErrorCode(status: number): string {
    switch (status) {
      case 400:
        return "BAD_REQUEST"
      case 401:
        return "UNAUTHORIZED"
      case 403:
        return "FORBIDDEN"
      case 404:
        return "NOT_FOUND"
      case 408:
        return "TIMEOUT"
      case 429:
        return "RATE_LIMIT"
      case 500:
        return "SERVER_ERROR"
      case 502:
        return "BAD_GATEWAY"
      case 503:
        return "SERVICE_UNAVAILABLE"
      default:
        return "UNKNOWN_ERROR"
    }
  }

  // Convenience methods
  async get<T>(endpoint: string, options?: Omit<RequestOptions, "method" | "body">) {
    return this.request<T>(endpoint, { ...options, method: "GET" })
  }

  async post<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, "method">) {
    return this.request<T>(endpoint, { ...options, method: "POST", body })
  }

  async put<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, "method">) {
    return this.request<T>(endpoint, { ...options, method: "PUT", body })
  }

  async patch<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, "method">) {
    return this.request<T>(endpoint, { ...options, method: "PATCH", body })
  }

  async delete<T>(endpoint: string, options?: Omit<RequestOptions, "method" | "body">) {
    return this.request<T>(endpoint, { ...options, method: "DELETE" })
  }
}

// Export singleton instance
export const apiClient = new ApiClient()

// Export types
export type { RequestOptions, HttpMethod }
