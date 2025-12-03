"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface PremiumCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
  glass?: boolean
}

export function PremiumCard({ children, className, hover = true, glow = false, glass = false }: PremiumCardProps) {
  return (
    <Card
      className={cn(
        "overflow-hidden transition-all duration-300",
        hover && "hover-lift hover:shadow-premium",
        glow && "hover:shadow-glow",
        glass && "glass-card",
        "rounded-card",
        className,
      )}
    >
      {children}
    </Card>
  )
}

export { CardContent }
