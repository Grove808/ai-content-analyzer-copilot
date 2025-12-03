import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-accent/5">
      <div className="text-center">
        <div className="relative inline-flex items-center justify-center mb-6">
          <div className="absolute inset-0 gradient-primary rounded-full blur-xl opacity-50 animate-pulse"></div>
          <div className="relative w-16 h-16 rounded-full gradient-primary flex items-center justify-center shadow-glow">
            <Loader2 className="h-8 w-8 text-white animate-spin" />
          </div>
        </div>
        <h2 className="text-xl font-semibold mb-2 tracking-tight">Loading</h2>
        <p className="text-muted-foreground">Please wait while we prepare your content...</p>
      </div>
    </div>
  )
}
