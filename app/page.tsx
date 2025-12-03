import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { PremiumCard, CardContent } from "@/components/premium-card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Sparkles,
  Zap,
  Shield,
  TrendingUp,
  FileText,
  BarChart3,
  Brain,
  CheckCircle2,
  ArrowRight,
  Star,
  Users,
  Award,
} from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 gradient-radial opacity-50"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col items-center text-center gap-8 animate-fade-in-up">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 shadow-glow px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              AI-Powered Content Analysis
            </Badge>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-[1.1] tracking-tight">
              Transform Your Content <br />
              <span className="text-primary">With AI Insights</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl text-pretty leading-relaxed font-light">
              Analyze, optimize, and elevate your content strategy with advanced AI technology. Get actionable insights
              in seconds.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button size="lg" className="text-base px-8 h-12 shadow-glow hover-scale" asChild>
                <Link href="/dashboard">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 h-12 bg-background hover-scale" asChild>
                <Link href="/analyze">Try Demo</Link>
              </Button>
            </div>

            <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground flex-wrap justify-center">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-8 w-8 rounded-full bg-gradient-primary border-2 border-background"></div>
                  ))}
                </div>
                <span className="font-medium">10,000+ users</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
                <span className="ml-2 font-medium">4.9/5 rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="glass-card rounded-card p-8 shadow-premium">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="hover-lift transition-all">
                <p className="text-5xl font-bold text-primary">10K+</p>
                <p className="text-sm text-muted-foreground mt-3 font-medium">Content Analyzed</p>
              </div>
              <div className="hover-lift transition-all">
                <p className="text-5xl font-bold text-primary">98%</p>
                <p className="text-sm text-muted-foreground mt-3 font-medium">Accuracy Rate</p>
              </div>
              <div className="hover-lift transition-all">
                <p className="text-5xl font-bold text-primary">2M+</p>
                <p className="text-sm text-muted-foreground mt-3 font-medium">Words Processed</p>
              </div>
              <div className="hover-lift transition-all">
                <p className="text-5xl font-bold text-primary">24/7</p>
                <p className="text-sm text-muted-foreground mt-3 font-medium">AI Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Award className="h-3 w-3 mr-1" />
              Premium Features
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance tracking-tight">
              Powerful Features for Content Excellence
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed font-light">
              Everything you need to analyze, optimize, and improve your content performance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PremiumCard hover glow>
              <CardContent className="p-8">
                <div className="rounded-xl gradient-primary p-4 w-fit mb-6 shadow-glow">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight">AI-Powered Analysis</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Advanced machine learning algorithms analyze your content for readability, tone, and engagement
                  potential.
                </p>
              </CardContent>
            </PremiumCard>

            <PremiumCard hover glow>
              <CardContent className="p-8">
                <div className="rounded-xl gradient-primary p-4 w-fit mb-6 shadow-glow">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight">Real-Time Insights</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get instant feedback and actionable recommendations to improve your content as you write.
                </p>
              </CardContent>
            </PremiumCard>

            <PremiumCard hover glow>
              <CardContent className="p-8">
                <div className="rounded-xl gradient-primary p-4 w-fit mb-6 shadow-glow">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight">Performance Metrics</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Track key performance indicators and visualize your content's impact with comprehensive analytics.
                </p>
              </CardContent>
            </PremiumCard>

            <PremiumCard hover glow>
              <CardContent className="p-8">
                <div className="rounded-xl gradient-primary p-4 w-fit mb-6 shadow-glow">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight">Multi-Format Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Analyze articles, blog posts, social media content, and more across multiple formats.
                </p>
              </CardContent>
            </PremiumCard>

            <PremiumCard hover glow>
              <CardContent className="p-8">
                <div className="rounded-xl gradient-primary p-4 w-fit mb-6 shadow-glow">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight">Secure & Private</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enterprise-grade security ensures your content stays private and protected at all times.
                </p>
              </CardContent>
            </PremiumCard>

            <PremiumCard hover glow>
              <CardContent className="p-8">
                <div className="rounded-xl gradient-primary p-4 w-fit mb-6 shadow-glow">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight">SEO Optimization</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Optimize your content for search engines with AI-driven keyword and structure recommendations.
                </p>
              </CardContent>
            </PremiumCard>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-accent/10 relative overflow-hidden">
        <div className="absolute inset-0 gradient-radial opacity-30"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance tracking-tight">Simple, Fast, Effective</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed font-light">
              Get started in minutes with our streamlined workflow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: "Upload Content",
                description: "Paste your text or upload documents in various formats",
              },
              {
                step: 2,
                title: "AI Analysis",
                description: "Our AI processes and analyzes your content in seconds",
              },
              {
                step: 3,
                title: "Get Insights",
                description: "Review detailed reports and actionable recommendations",
              },
            ].map((item) => (
              <div key={item.step} className="text-center hover-lift">
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="absolute inset-0 gradient-primary rounded-full blur-xl opacity-50"></div>
                  <div className="relative rounded-full gradient-primary text-white w-20 h-20 flex items-center justify-center text-3xl font-bold shadow-glow">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-3 tracking-tight">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <PremiumCard glass className="shadow-premium">
            <CardContent className="p-12 md:p-16 text-center">
              <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
                <Users className="h-3 w-3 mr-1" />
                Join 10,000+ Content Creators
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance tracking-tight">
                Ready to Transform Your Content?
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty leading-relaxed font-light max-w-2xl mx-auto">
                Join thousands of content creators using AI to create better, more engaging content.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="text-base px-8 h-12 shadow-glow hover-scale" asChild>
                  <Link href="/dashboard">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8 h-12 bg-background hover-scale" asChild>
                  <Link href="/analyze">See It In Action</Link>
                </Button>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground flex-wrap">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="font-medium">No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="font-medium">Free 14-day trial</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="font-medium">Cancel anytime</span>
                </div>
              </div>
            </CardContent>
          </PremiumCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="font-bold">Content Comprehension CoPilot</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Professional SaaS platform for AI-powered content analysis and optimization.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/dashboard" className="hover:text-primary transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/analyze" className="hover:text-primary transition-colors">
                    Analyze
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    API
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Content Comprehension CoPilot. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
