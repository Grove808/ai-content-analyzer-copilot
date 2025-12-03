"use client"

import { AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface ApiErrorDisplayProps {
  error: Error
  onRetry?: () => void
  className?: string
}

export function ApiErrorDisplay({ error, onRetry, className }: ApiErrorDisplayProps) {
  const isNetworkError = error.message.includes("network") || error.message.includes("timeout")
  const isServerError = error.message.includes("500") || error.message.includes("502") || error.message.includes("503")

  return (
    <Card className={className}>
      <CardContent className="p-6 text-center">
        <div className="rounded-full bg-destructive/10 w-12 h-12 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="h-6 w-6 text-destructive" />
        </div>
        <h3 className="text-lg font-semibold mb-2">
          {isNetworkError && "Connection Error"}
          {isServerError && "Server Error"}
          {!isNetworkError && !isServerError && "Something Went Wrong"}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {isNetworkError && "Unable to connect to the server. Please check your internet connection."}
          {isServerError && "The server is experiencing issues. Please try again later."}
          {!isNetworkError && !isServerError && error.message}
        </p>
        {onRetry && (
          <Button onClick={onRetry} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
