"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, RefreshCw, Home } from "lucide-react"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log error to console in development
    if (process.env.NODE_ENV === "development") {
      console.error("[v0] Global error caught:", error)
    }
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-accent/5">
      <Card className="max-w-lg w-full shadow-premium">
        <CardContent className="p-8 md:p-12 text-center">
          <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-destructive/10">
            <AlertTriangle className="h-10 w-10 text-destructive" />
          </div>

          <h1 className="text-6xl font-bold text-destructive mb-4">500</h1>
          <h2 className="text-2xl font-semibold mb-3 tracking-tight">Something Went Wrong</h2>
          <p className="text-muted-foreground mb-2 leading-relaxed">
            We encountered an unexpected error. Our team has been notified and is working on a fix.
          </p>

          {process.env.NODE_ENV === "development" && error.message && (
            <div className="my-6 p-4 bg-muted rounded-lg text-left">
              <p className="text-xs font-mono text-muted-foreground break-all">{error.message}</p>
              {error.digest && <p className="text-xs font-mono text-muted-foreground mt-2">Error ID: {error.digest}</p>}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <Button onClick={reset} className="shadow-glow hover-scale" size="lg">
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
            <Button asChild variant="outline" className="hover-scale bg-transparent" size="lg">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Go Home
              </Link>
            </Button>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              If the problem persists, please contact{" "}
              <a href="mailto:support@aicontentanalyzer.com" className="text-primary hover:underline">
                support@aicontentanalyzer.com
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
