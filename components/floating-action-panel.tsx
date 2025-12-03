"use client"

import { Button } from "@/components/ui/button"
import { Plus, FileText, BarChart3, Settings } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export function FloatingActionPanel() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isOpen && (
        <div className="mb-4 space-y-2 animate-in slide-in-from-bottom-2">
          <Button size="lg" className="w-full justify-start gap-3 shadow-premium hover-lift" asChild>
            <Link href="/analyze">
              <FileText className="h-5 w-5" />
              New Analysis
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full justify-start gap-3 shadow-premium hover-lift bg-card"
            asChild
          >
            <Link href="/dashboard">
              <BarChart3 className="h-5 w-5" />
              View Reports
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full justify-start gap-3 shadow-premium hover-lift bg-card"
            asChild
          >
            <Link href="/settings">
              <Settings className="h-5 w-5" />
              Settings
            </Link>
          </Button>
        </div>
      )}

      <Button
        size="lg"
        className="h-14 w-14 rounded-full shadow-glow hover:scale-110 transition-transform"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Plus className={`h-6 w-6 transition-transform ${isOpen ? "rotate-45" : ""}`} />
      </Button>
    </div>
  )
}
