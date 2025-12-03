import { PremiumCard, CardContent } from "@/components/premium-card"
import type { LucideIcon } from "lucide-react"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: {
    value: string
    positive: boolean
  }
}

export function StatsCard({ title, value, description, icon: Icon, trend }: StatsCardProps) {
  return (
    <PremiumCard hover glow>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-2">{title}</p>
            <p className="text-4xl font-bold text-foreground tracking-tight">{value}</p>
          </div>
          <div className="rounded-xl gradient-primary p-3 shadow-glow">
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
        <div className="flex items-center justify-between">
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
          {trend && (
            <div
              className={`flex items-center gap-1 text-sm font-semibold ${trend.positive ? "text-green-600" : "text-red-600"}`}
            >
              {trend.positive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span>
                {trend.positive ? "+" : ""}
                {trend.value}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </PremiumCard>
  )
}
