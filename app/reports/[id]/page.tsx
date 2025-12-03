import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Download,
  Share2,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  FileText,
  Eye,
  Clock,
  Target,
} from "lucide-react"
import Link from "next/link"
import { ErrorBoundary } from "@/components/error-boundary"

export default function ReportDetailsPage() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Header />

        <div className="flex flex-1">
          <Sidebar />

          <main className="flex-1 p-6 md:p-8 bg-background">
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <Button variant="ghost" size="sm" asChild className="mb-2">
                    <Link href="/dashboard">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to Dashboard
                    </Link>
                  </Button>
                  <h1 className="text-3xl font-bold text-balance">Introduction to AI Content Writing</h1>
                  <p className="text-sm text-muted-foreground">Analyzed on January 15, 2025 at 10:30 AM</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              {/* Overall Score Card */}
              <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="relative">
                      <div className="w-32 h-32 rounded-full border-8 border-primary/20 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-primary">92</div>
                          <div className="text-sm text-muted-foreground">Score</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h2 className="text-2xl font-bold mb-2">Excellent Performance!</h2>
                      <p className="text-muted-foreground leading-relaxed">
                        Your content demonstrates strong readability, engagement potential, and SEO optimization. Minor
                        improvements can push it to perfection.
                      </p>
                      <Badge className="mt-4 bg-green-500/10 text-green-700 hover:bg-green-500/20 border-green-500/20">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Excellent
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Metrics Grid */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="rounded-lg bg-primary/10 p-3">
                        <Eye className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-2xl font-bold text-primary">95%</span>
                    </div>
                    <h3 className="font-semibold mb-1">Readability</h3>
                    <p className="text-xs text-muted-foreground">Very easy to read</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="rounded-lg bg-primary/10 p-3">
                        <Target className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-2xl font-bold text-primary">88%</span>
                    </div>
                    <h3 className="font-semibold mb-1">SEO Score</h3>
                    <p className="text-xs text-muted-foreground">Well optimized</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="rounded-lg bg-primary/10 p-3">
                        <TrendingUp className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-2xl font-bold text-primary">91%</span>
                    </div>
                    <h3 className="font-semibold mb-1">Engagement</h3>
                    <p className="text-xs text-muted-foreground">Highly engaging</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="rounded-lg bg-primary/10 p-3">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-2xl font-bold text-primary">5 min</span>
                    </div>
                    <h3 className="font-semibold mb-1">Read Time</h3>
                    <p className="text-xs text-muted-foreground">Average time</p>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Analysis */}
              <div className="grid gap-6 md:grid-cols-2">
                {/* Strengths */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      Strengths
                    </CardTitle>
                    <CardDescription>What's working well in your content</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Sentence Structure</span>
                        <span className="text-sm text-muted-foreground">98%</span>
                      </div>
                      <Progress value={98} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Keyword Usage</span>
                        <span className="text-sm text-muted-foreground">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Content Flow</span>
                        <span className="text-sm text-muted-foreground">95%</span>
                      </div>
                      <Progress value={95} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Grammar</span>
                        <span className="text-sm text-muted-foreground">100%</span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                {/* Areas to Improve */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-orange-600" />
                      Areas to Improve
                    </CardTitle>
                    <CardDescription>Opportunities for enhancement</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Meta Description</span>
                        <span className="text-sm text-muted-foreground">75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Header Tags</span>
                        <span className="text-sm text-muted-foreground">80%</span>
                      </div>
                      <Progress value={80} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Internal Links</span>
                        <span className="text-sm text-muted-foreground">70%</span>
                      </div>
                      <Progress value={70} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Image Alt Text</span>
                        <span className="text-sm text-muted-foreground">65%</span>
                      </div>
                      <Progress value={65} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    AI Recommendations
                  </CardTitle>
                  <CardDescription>Actionable insights to improve your content</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-4 p-4 bg-accent/50 rounded-lg border border-border">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Optimize Meta Description</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Add a compelling meta description between 150-160 characters that includes your primary
                          keyword to improve click-through rates from search results.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 bg-accent/50 rounded-lg border border-border">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Add More Internal Links</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Include 3-5 internal links to related content on your site. This helps with SEO and keeps
                          readers engaged with your content for longer periods.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 bg-accent/50 rounded-lg border border-border">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Improve Image Accessibility</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Add descriptive alt text to all images. This improves accessibility for screen readers and
                          helps search engines understand your visual content.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 bg-accent/50 rounded-lg border border-border">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">4</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Enhance Header Structure</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Use H2 and H3 tags more strategically to break up content and include relevant keywords in
                          subheadings for better SEO performance.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Content Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Content Statistics</CardTitle>
                  <CardDescription>Detailed metrics about your content</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Word Count</p>
                      <p className="text-2xl font-bold">1,250</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Sentences</p>
                      <p className="text-2xl font-bold">68</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Paragraphs</p>
                      <p className="text-2xl font-bold">12</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Reading Level</p>
                      <p className="text-2xl font-bold">8th</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}
