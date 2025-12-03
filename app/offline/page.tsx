"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { WifiOff, RefreshCw, Home } from "lucide-react"

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-accent/5">
      <Card className="max-w-lg w-full shadow-premium">
        <CardContent className="p-8 md:p-12 text-center">
          <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted">
            <WifiOff className="h-10 w-10 text-muted-foreground" />
          </div>

          <h2 className="text-2xl font-semibold mb-3 tracking-tight">You're Offline</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            It looks like you've lost your internet connection. Please check your network settings and try again.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => window.location.reload()} className="shadow-glow hover-scale" size="lg">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry Connection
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
              Some features may be available offline. Check your connection and refresh to access all features.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
