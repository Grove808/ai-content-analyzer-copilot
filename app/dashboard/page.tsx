import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { StatsCard } from "@/components/stats-card"
import { DataTable } from "@/components/data-table"
import { ActivityFeed } from "@/components/activity-feed"
import { FloatingActionPanel } from "@/components/floating-action-panel"
import { Button } from "@/components/ui/button"
import { PremiumCard, CardContent } from "@/components/premium-card"
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, TrendingUp, Clock, CheckCircle2, PlusCircle, BarChart3, Zap, Target } from "lucide-react"
import Link from "next/link"
import { ErrorBoundary } from "@/components/error-boundary"

// Mock data
const recentAnalyses = [
  {
    id: "1",
    title: "Introduction to AI Content Writing",
    date: "2025-01-15",
    score: 92,
    status: "excellent" as const,
    wordCount: 1250,
  },
  {
    id: "2",
    title: "Best Practices for SEO in 2025",
    date: "2025-01-14",
    score: 85,
    status: "good" as const,
    wordCount: 2100,
  },
  {
    id: "3",
    title: "Marketing Strategies for Startups",
    date: "2025-01-13",
    score: 78,
    status: "good" as const,
    wordCount: 1800,
  },
  {
    id: "4",
    title: "Content Marketing Trends",
    date: "2025-01-12",
    score: 65,
    status: "needs-work" as const,
    wordCount: 950,
  },
  {
    id: "5",
    title: "Social Media Strategy Guide",
    date: "2025-01-11",
    score: 88,
    status: "good" as const,
    wordCount: 1600,
  },
]

export default function DashboardPage() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Header />

        <div className="flex flex-1">
          <Sidebar />

          <main className="flex-1 p-6 md:p-8 bg-gradient-to-br from-background via-background to-accent/5 custom-scrollbar">
            <div className="max-w-7xl mx-auto space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 glass-card rounded-card shadow-premium">
                <div>
                  <h1 className="text-4xl font-bold text-balance tracking-tight">Dashboard</h1>
                  <p className="text-muted-foreground mt-2 text-lg">
                    Welcome back! Here's your content analysis overview.
                  </p>
                </div>
                <Button size="lg" className="shadow-glow hover-scale" asChild>
                  <Link href="/analyze">
                    <PlusCircle className="h-5 w-5 mr-2" />
                    New Analysis
                  </Link>
                </Button>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                  title="Total Analyses"
                  value="127"
                  description="All time"
                  icon={FileText}
                  trend={{ value: "12%", positive: true }}
                />
                <StatsCard
                  title="Average Score"
                  value="85%"
                  description="Last 30 days"
                  icon={TrendingUp}
                  trend={{ value: "5%", positive: true }}
                />
                <StatsCard
                  title="Time Saved"
                  value="48h"
                  description="This month"
                  icon={Clock}
                  trend={{ value: "8h", positive: true }}
                />
                <StatsCard
                  title="Completed"
                  value="94%"
                  description="Success rate"
                  icon={CheckCircle2}
                  trend={{ value: "2%", positive: true }}
                />
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <PremiumCard hover glow className="cursor-pointer hover-scale">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl gradient-primary p-3 shadow-glow">
                        <BarChart3 className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">View Reports</h3>
                        <p className="text-sm text-muted-foreground">Access all your analysis reports</p>
                      </div>
                    </div>
                  </CardContent>
                </PremiumCard>

                <PremiumCard hover glow className="cursor-pointer hover-scale">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl gradient-primary p-3 shadow-glow">
                        <Zap className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Quick Analyze</h3>
                        <p className="text-sm text-muted-foreground">Start instant content analysis</p>
                      </div>
                    </div>
                  </CardContent>
                </PremiumCard>

                <PremiumCard hover glow className="cursor-pointer hover-scale">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl gradient-primary p-3 shadow-glow">
                        <Target className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Set Goals</h3>
                        <p className="text-sm text-muted-foreground">Define content quality targets</p>
                      </div>
                    </div>
                  </CardContent>
                </PremiumCard>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Content Performance</CardTitle>
                      <CardDescription className="text-base">Your content quality trending over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-72 flex items-center justify-center relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/5 to-primary/10">
                        <div className="absolute inset-0 gradient-radial opacity-30"></div>
                        <div className="text-center relative z-10">
                          <div className="mb-4 inline-flex items-center justify-center w-20 h-20 rounded-full gradient-primary shadow-glow">
                            <TrendingUp className="h-10 w-10 text-white" />
                          </div>
                          <p className="text-lg font-semibold mb-2">Performance Analytics</p>
                          <p className="text-sm text-muted-foreground">Average score trending upward +15%</p>
                          <div className="mt-6 flex items-center justify-center gap-8">
                            <div>
                              <p className="text-3xl font-bold gradient-blue bg-clip-text text-transparent">92</p>
                              <p className="text-xs text-muted-foreground mt-1">Peak Score</p>
                            </div>
                            <div className="h-12 w-px bg-border"></div>
                            <div>
                              <p className="text-3xl font-bold gradient-blue bg-clip-text text-transparent">85</p>
                              <p className="text-xs text-muted-foreground mt-1">Avg Score</p>
                            </div>
                            <div className="h-12 w-px bg-border"></div>
                            <div>
                              <p className="text-3xl font-bold gradient-blue bg-clip-text text-transparent">127</p>
                              <p className="text-xs text-muted-foreground mt-1">Total</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </PremiumCard>
                </div>

                <div>
                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-xl tracking-tight">Content Types</CardTitle>
                      <CardDescription>Analysis by category</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-5">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-semibold">Blog Posts</span>
                            <span className="text-sm font-bold text-primary">45%</span>
                          </div>
                          <div className="h-3 bg-muted rounded-full overflow-hidden shadow-inner">
                            <div
                              className="h-full gradient-blue rounded-full shadow-glow transition-all duration-500"
                              style={{ width: "45%" }}
                            ></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-semibold">Articles</span>
                            <span className="text-sm font-bold text-primary">30%</span>
                          </div>
                          <div className="h-3 bg-muted rounded-full overflow-hidden shadow-inner">
                            <div
                              className="h-full gradient-blue rounded-full shadow-glow transition-all duration-500"
                              style={{ width: "30%" }}
                            ></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-semibold">Social Media</span>
                            <span className="text-sm font-bold text-primary">25%</span>
                          </div>
                          <div className="h-3 bg-muted rounded-full overflow-hidden shadow-inner">
                            <div
                              className="h-full gradient-blue rounded-full shadow-glow transition-all duration-500"
                              style={{ width: "25%" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </PremiumCard>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <div>
                  <ActivityFeed />
                </div>

                <div className="lg:col-span-2">
                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Recent Analyses</CardTitle>
                      <CardDescription className="text-base">Your latest content analysis results</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <DataTable data={recentAnalyses} />
                    </CardContent>
                  </PremiumCard>
                </div>
              </div>
            </div>
          </main>
        </div>

        <FloatingActionPanel />
      </div>
    </ErrorBoundary>
  )
}
