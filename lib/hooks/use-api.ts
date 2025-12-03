"use client"

import { useState, useCallback } from "react"
import { logError } from "../error-handler"

export interface UseApiState<T> {
  data: T | null
  error: Error | null
  loading: boolean
  execute: (...args: unknown[]) => Promise<void>
  reset: () => void
}

export function useApi<T>(
  apiFunction: (...args: unknown[]) => Promise<{ data?: T; error?: string; statusCode: number }>,
): UseApiState<T> {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [loading, setLoading] = useState(false)

  const execute = useCallback(
    async (...args: unknown[]) => {
      try {
        setLoading(true)
        setError(null)

        console.log("[v0] Executing API call with args:", args)

        const response = await apiFunction(...args)

        if (response.error) {
          throw new Error(response.error)
        }

        if (response.data) {
          setData(response.data)
          console.log("[v0] API call successful, data received")
        }
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Unknown error")
        setError(error)
        logError(error, "useApi.execute")
      } finally {
        setLoading(false)
      }
    },
    [apiFunction],
  )

  const reset = useCallback(() => {
    setData(null)
    setError(null)
    setLoading(false)
  }, [])

  return { data, error, loading, execute, reset }
}
