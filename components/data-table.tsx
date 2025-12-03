import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, TrendingUp, TrendingDown } from "lucide-react"
import Link from "next/link"

interface DataTableProps {
  data: Array<{
    id: string
    title: string
    date: string
    score: number
    status: "excellent" | "good" | "needs-work"
    wordCount: number
  }>
}

export function DataTable({ data }: DataTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent":
        return (
          <Badge className="bg-green-500/10 text-green-700 hover:bg-green-500/20 border-green-500/20">Excellent</Badge>
        )
      case "good":
        return <Badge className="bg-blue-500/10 text-blue-700 hover:bg-blue-500/20 border-blue-500/20">Good</Badge>
      case "needs-work":
        return (
          <Badge className="bg-orange-500/10 text-orange-700 hover:bg-orange-500/20 border-orange-500/20">
            Needs Work
          </Badge>
        )
      default:
        return null
    }
  }

  const getScoreIcon = (score: number) => {
    if (score >= 80) {
      return <TrendingUp className="h-4 w-4 text-green-600" />
    }
    return <TrendingDown className="h-4 w-4 text-orange-600" />
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="font-semibold">Title</TableHead>
            <TableHead className="font-semibold">Date</TableHead>
            <TableHead className="font-semibold">Score</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold">Words</TableHead>
            <TableHead className="text-right font-semibold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.id} className="hover:bg-accent/50 transition-colors">
              <TableCell className="font-medium">{item.title}</TableCell>
              <TableCell className="text-muted-foreground">{item.date}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {getScoreIcon(item.score)}
                  <span className="font-semibold">{item.score}%</span>
                </div>
              </TableCell>
              <TableCell>{getStatusBadge(item.status)}</TableCell>
              <TableCell className="text-muted-foreground">{item.wordCount.toLocaleString()}</TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/reports/${item.id}`}>
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
