"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { PremiumCard, CardContent } from "@/components/premium-card"
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { ProgressRing } from "@/components/progress-ring"
import { ErrorBoundary } from "@/components/error-boundary"
import { Sparkles, FileText, Upload, Loader2, Zap, TrendingUp, Target, AlertCircle } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { contentAnalysisSchema, type ContentAnalysisInput } from "@/lib/validations"
import { safeAsync, logError } from "@/lib/safe-action"

export default function AnalyzePage() {
  const router = useRouter()
  const [analyzing, setAnalyzing] = useState(false)
  const [progress, setProgress] = useState(0)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm<ContentAnalysisInput>({
    resolver: zodResolver(contentAnalysisSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      contentType: "",
      content: "",
    },
  })

  const content = watch("content") || ""
  const title = watch("title") || ""
  const contentType = watch("contentType") || ""

  // Enhanced handleAnalyze with proper form validation
  const onSubmit = async (data: ContentAnalysisInput) => {
    console.log("[v0] Starting content analysis with data:", {
      title: data.title,
      contentType: data.contentType,
      contentLength: data.content.length,
    })

    setAnalyzing(true)
    setProgress(0)

    try {
      const { error: analyzeError } = await safeAsync(async () => {
        return new Promise<void>((resolve) => {
          const interval = setInterval(() => {
            setProgress((prev) => {
              if (prev >= 100) {
                clearInterval(interval)
                console.log("[v0] Analysis complete, redirecting to report")
                setTimeout(() => {
                  router.push("/reports/1")
                }, 500)
                resolve()
                return 100
              }
              return prev + 10
            })
          }, 200)
        })
      })

      if (analyzeError) {
        throw analyzeError
      }
    } catch (err) {
      logError(err, "AnalyzePage.onSubmit")
      setAnalyzing(false)
      setProgress(0)
    }
  }

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length
  const charCount = content.length
  const readingTime = Math.ceil(wordCount / 200)
  const contentScore = Math.min(100, Math.floor((wordCount / 1000) * 100))

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Header />

        <div className="flex flex-1">
          <Sidebar />

          <main className="flex-1 p-6 md:p-8 bg-gradient-to-br from-background via-background to-accent/5 custom-scrollbar">
            <div className="max-w-5xl mx-auto space-y-8">
              <div className="glass-card rounded-card p-6 shadow-premium">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-4xl font-bold text-balance tracking-tight">Analyze Content</h1>
                    <p className="text-muted-foreground mt-2 text-lg leading-relaxed">
                      Submit your content for AI-powered analysis and get actionable insights
                    </p>
                  </div>
                  {!analyzing && wordCount > 0 && (
                    <div className="animate-in slide-in-from-right-2">
                      <ProgressRing progress={contentScore} size={80} strokeWidth={6} />
                    </div>
                  )}
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="lg:col-span-2 space-y-6">
                    <PremiumCard hover glow>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-2xl tracking-tight">
                          <div className="rounded-lg gradient-primary p-2">
                            <Sparkles className="h-5 w-5 text-white" />
                          </div>
                          Content Analysis
                        </CardTitle>
                        <CardDescription className="text-base">
                          Enter your content details below to start the analysis
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-2">
                          <Label htmlFor="title" className="text-base font-semibold">
                            Content Title
                          </Label>
                          <Input
                            id="title"
                            placeholder="Enter a descriptive title for your content"
                            {...register("title")}
                            className={`text-base h-12 hover-scale focus:shadow-glow transition-all ${
                              errors.title ? "border-destructive focus-visible:ring-destructive" : ""
                            }`}
                          />
                          {errors.title && (
                            <div className="flex items-center gap-2 text-sm text-destructive animate-in slide-in-from-top-1">
                              <AlertCircle className="h-4 w-4" />
                              <span>{errors.title.message}</span>
                            </div>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="content-type" className="text-base font-semibold">
                            Content Type
                          </Label>
                          <Select
                            value={contentType}
                            onValueChange={(value) => setValue("contentType", value, { shouldValidate: true })}
                          >
                            <SelectTrigger
                              id="content-type"
                              className={`text-base h-12 hover-scale ${errors.contentType ? "border-destructive" : ""}`}
                            >
                              <SelectValue placeholder="Select content type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="blog-post">Blog Post</SelectItem>
                              <SelectItem value="article">Article</SelectItem>
                              <SelectItem value="social-media">Social Media</SelectItem>
                              <SelectItem value="email">Email</SelectItem>
                              <SelectItem value="landing-page">Landing Page</SelectItem>
                              <SelectItem value="product-description">Product Description</SelectItem>
                            </SelectContent>
                          </Select>
                          {errors.contentType && (
                            <div className="flex items-center gap-2 text-sm text-destructive animate-in slide-in-from-top-1">
                              <AlertCircle className="h-4 w-4" />
                              <span>{errors.contentType.message}</span>
                            </div>
                          )}
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="content" className="text-base font-semibold">
                              Content
                            </Label>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="font-semibold text-primary">{wordCount} words</span>
                              <span className="text-muted-foreground">{charCount} chars</span>
                              <span className="text-muted-foreground">{readingTime} min read</span>
                            </div>
                          </div>
                          <Textarea
                            id="content"
                            placeholder="Paste your content here for analysis..."
                            {...register("content")}
                            className={`min-h-[350px] text-base resize-none leading-relaxed hover-scale focus:shadow-glow transition-all ${
                              errors.content ? "border-destructive focus-visible:ring-destructive" : ""
                            }`}
                          />
                          {errors.content && (
                            <div className="flex items-center gap-2 text-sm text-destructive animate-in slide-in-from-top-1">
                              <AlertCircle className="h-4 w-4" />
                              <span>{errors.content.message}</span>
                            </div>
                          )}
                          {!errors.content && (
                            <p className="text-sm text-muted-foreground">
                              Minimum 50 words recommended for accurate analysis
                            </p>
                          )}
                        </div>

                        <div className="border-2 border-dashed border-primary/30 rounded-xl p-8 text-center hover-lift transition-all bg-gradient-to-br from-primary/5 to-transparent">
                          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary mb-4 shadow-glow">
                            <Upload className="h-8 w-8 text-white" />
                          </div>
                          <p className="text-base font-semibold mb-2">Upload a file</p>
                          <p className="text-sm text-muted-foreground mb-4">
                            Supports .txt, .doc, .docx files up to 10MB
                          </p>
                          <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            disabled
                            className="hover-scale bg-transparent"
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Choose File
                          </Button>
                        </div>

                        {analyzing && (
                          <div className="space-y-4 p-6 glass-card rounded-xl border-2 border-primary/20 shadow-glow animate-in slide-in-from-bottom-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Loader2 className="h-5 w-5 animate-spin text-primary" />
                                <span className="text-base font-semibold">Analyzing your content...</span>
                              </div>
                              <span className="text-2xl font-bold text-primary">{progress}%</span>
                            </div>
                            <Progress value={progress} className="h-3" />
                            <p className="text-sm text-muted-foreground">
                              {progress < 30 && "Processing text structure..."}
                              {progress >= 30 && progress < 60 && "Analyzing readability and tone..."}
                              {progress >= 60 && progress < 90 && "Evaluating SEO and engagement..."}
                              {progress >= 90 && "Generating insights..."}
                            </p>
                          </div>
                        )}

                        <Button
                          type="submit"
                          disabled={!isValid || analyzing}
                          className="w-full text-base h-14 text-lg shadow-glow hover-scale"
                          size="lg"
                        >
                          {analyzing ? (
                            <>
                              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                              Analyzing...
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-5 w-5 mr-2" />
                              Analyze Content
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </PremiumCard>
                  </div>

                  <div className="space-y-6">
                    <PremiumCard hover glow>
                      <CardHeader>
                        <CardTitle className="text-lg">Content Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                          <div className="flex items-center gap-3">
                            <div className="rounded-lg gradient-primary p-2">
                              <FileText className="h-4 w-4 text-white" />
                            </div>
                            <span className="text-sm font-medium">Words</span>
                          </div>
                          <span className="text-lg font-bold">{wordCount}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                          <div className="flex items-center gap-3">
                            <div className="rounded-lg gradient-primary p-2">
                              <TrendingUp className="h-4 w-4 text-white" />
                            </div>
                            <span className="text-sm font-medium">Reading Time</span>
                          </div>
                          <span className="text-lg font-bold">{readingTime} min</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                          <div className="flex items-center gap-3">
                            <div className="rounded-lg gradient-primary p-2">
                              <Target className="h-4 w-4 text-white" />
                            </div>
                            <span className="text-sm font-medium">Completeness</span>
                          </div>
                          <span className="text-lg font-bold">{contentScore}%</span>
                        </div>
                      </CardContent>
                    </PremiumCard>

                    <PremiumCard hover className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Zap className="h-5 w-5 text-primary" />
                          Pro Tips
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3 text-sm leading-relaxed">
                          <li className="flex items-start gap-3 p-2 rounded-lg hover:bg-background/50 transition-colors">
                            <span className="text-primary font-bold text-lg">•</span>
                            <span>Provide at least 100 words for comprehensive analysis</span>
                          </li>
                          <li className="flex items-start gap-3 p-2 rounded-lg hover:bg-background/50 transition-colors">
                            <span className="text-primary font-bold text-lg">•</span>
                            <span>Include your target keywords for SEO analysis</span>
                          </li>
                          <li className="flex items-start gap-3 p-2 rounded-lg hover:bg-background/50 transition-colors">
                            <span className="text-primary font-bold text-lg">•</span>
                            <span>Select the correct content type for accurate recommendations</span>
                          </li>
                          <li className="flex items-start gap-3 p-2 rounded-lg hover:bg-background/50 transition-colors">
                            <span className="text-primary font-bold text-lg">•</span>
                            <span>Review your content for formatting before submission</span>
                          </li>
                        </ul>
                      </CardContent>
                    </PremiumCard>
                  </div>
                </div>
              </form>
            </div>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}
