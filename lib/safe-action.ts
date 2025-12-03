// Safe wrapper for async operations with error handling

import { logError } from "./error-handler"

export { logError } from "./error-handler"

export async function safeAsync<T>(
  fn: () => Promise<T>,
  fallback?: T,
): Promise<{ data: T | null; error: Error | null }> {
  try {
    const data = await fn()
    return { data, error: null }
  } catch (error) {
    logError(error)
    return {
      data: fallback ?? null,
      error: error instanceof Error ? error : new Error("Unknown error"),
    }
  }
}

export function safeSync<T>(fn: () => T, fallback?: T): { data: T | null; error: Error | null } {
  try {
    const data = fn()
    return { data, error: null }
  } catch (error) {
    logError(error)
    return {
      data: fallback ?? null,
      error: error instanceof Error ? error : new Error("Unknown error"),
    }
  }
}
