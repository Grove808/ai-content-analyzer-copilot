// Global error handler utilities

export class AppError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number,
  ) {
    super(message)
    this.name = "AppError"
  }
}

export function handleApiError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error
  }

  if (error instanceof Error) {
    return new AppError(error.message, "UNKNOWN_ERROR", 500)
  }

  return new AppError("An unexpected error occurred", "UNKNOWN_ERROR", 500)
}

export function logError(error: unknown, context?: string) {
  if (process.env.NODE_ENV === "development") {
    console.error(`[v0] Error${context ? ` in ${context}` : ""}:`, error)
  }
}

// Retry logic for API calls
export async function retryAsync<T>(
  fn: () => Promise<T>,
  options: {
    maxRetries?: number
    delay?: number
    backoff?: boolean
  } = {},
): Promise<T> {
  const { maxRetries = 3, delay = 1000, backoff = true } = options
  let lastError: unknown

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error
      if (i < maxRetries - 1) {
        const waitTime = backoff ? delay * Math.pow(2, i) : delay
        await new Promise((resolve) => setTimeout(resolve, waitTime))
      }
    }
  }

  throw lastError
}

// Timeout wrapper
export async function withTimeout<T>(promise: Promise<T>, timeoutMs = 30000): Promise<T> {
  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new AppError("Request timeout", "TIMEOUT", 408)), timeoutMs),
  )

  return Promise.race([promise, timeoutPromise])
}
