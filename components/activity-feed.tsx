import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, FileText, CheckCircle2, AlertCircle } from "lucide-react"

const activities = [
  {
    id: 1,
    action: "Content analyzed",
    title: "Marketing Blog Post",
    time: "2 minutes ago",
    status: "completed",
    icon: CheckCircle2,
  },
  {
    id: 2,
    action: "Report generated",
    title: "Q4 Content Strategy",
    time: "15 minutes ago",
    status: "completed",
    icon: FileText,
  },
  {
    id: 3,
    action: "Analysis in progress",
    title: "Product Launch Article",
    time: "30 minutes ago",
    status: "processing",
    icon: Clock,
  },
  {
    id: 4,
    action: "Review needed",
    title: "Technical Documentation",
    time: "1 hour ago",
    status: "warning",
    icon: AlertCircle,
  },
]

const statusColors = {
  completed: "bg-green-500/10 text-green-500 border-green-500/20",
  processing: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  warning: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
}

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="relative">
                {index !== activities.length - 1 && <div className="absolute left-5 top-10 h-full w-px bg-border" />}
                <div className="flex gap-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${statusColors[activity.status as keyof typeof statusColors]} border`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <p className="text-xs text-muted-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                  <Badge variant="outline" className={statusColors[activity.status as keyof typeof statusColors]}>
                    {activity.status}
                  </Badge>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
