"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { StatsCard } from "@/components/stats-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, Users, TrendingUp, Copy, Share2, Mail, Download, ExternalLink, Gift, Target } from "lucide-react"
import { useState } from "react"

// Mock data
const referrals = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    date: "2025-01-10",
    status: "active" as const,
    earnings: "$250",
    plan: "Pro",
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@example.com",
    date: "2025-01-08",
    status: "active" as const,
    earnings: "$150",
    plan: "Business",
  },
  {
    id: "3",
    name: "Emma Wilson",
    email: "emma.w@example.com",
    date: "2025-01-05",
    status: "pending" as const,
    earnings: "$0",
    plan: "Trial",
  },
  {
    id: "4",
    name: "David Martinez",
    email: "d.martinez@example.com",
    date: "2024-12-28",
    status: "active" as const,
    earnings: "$250",
    plan: "Pro",
  },
  {
    id: "5",
    name: "Lisa Anderson",
    email: "lisa.a@example.com",
    date: "2024-12-20",
    status: "cancelled" as const,
    earnings: "$50",
    plan: "Starter",
  },
]

const marketingMaterials = [
  {
    title: "Product Banner (1200x628)",
    type: "Image",
    downloads: 234,
  },
  {
    title: "Email Template",
    type: "HTML",
    downloads: 189,
  },
  {
    title: "Social Media Kit",
    type: "ZIP",
    downloads: 312,
  },
  {
    title: "Product Presentation",
    type: "PDF",
    downloads: 156,
  },
]

export default function AffiliatesPage() {
  const [copied, setCopied] = useState(false)
  const referralLink = "https://aicontentanalyzer.com/ref/YOUR_CODE"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 bg-background">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-balance">Affiliate Program</h1>
              <p className="text-muted-foreground mt-1">Earn 30% commission on every referral for 12 months</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <StatsCard
                title="Total Earnings"
                value="$2,450"
                description="Lifetime"
                icon={DollarSign}
                trend={{ value: "$320", positive: true }}
              />
              <StatsCard
                title="Active Referrals"
                value="18"
                description="Paying customers"
                icon={Users}
                trend={{ value: "3", positive: true }}
              />
              <StatsCard
                title="Conversion Rate"
                value="24%"
                description="Last 30 days"
                icon={TrendingUp}
                trend={{ value: "4%", positive: true }}
              />
              <StatsCard
                title="Pending Payout"
                value="$680"
                description="Next payout: Jan 31"
                icon={Target}
                trend={{ value: "$150", positive: true }}
              />
            </div>

            {/* Referral Link Section */}
            <Card>
              <CardHeader>
                <CardTitle>Your Referral Link</CardTitle>
                <CardDescription>Share this link to start earning commissions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input value={referralLink} readOnly className="font-mono text-sm" />
                  <Button onClick={copyToClipboard} variant="outline" className="shrink-0 bg-transparent">
                    <Copy className="h-4 w-4 mr-2" />
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="h-4 w-4 mr-2" />
                    Email
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Twitter
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    LinkedIn
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Commission Structure */}
            <Card>
              <CardHeader>
                <CardTitle>Commission Structure</CardTitle>
                <CardDescription>Earn generous commissions on all plans</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border border-border p-4 text-center">
                    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                      <Gift className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-1">Starter Plan</h3>
                    <p className="text-2xl font-bold text-primary mb-1">$15</p>
                    <p className="text-xs text-muted-foreground">per referral/month</p>
                  </div>

                  <div className="rounded-lg border-2 border-primary bg-primary/5 p-4 text-center">
                    <Badge className="mb-3">Most Popular</Badge>
                    <div className="rounded-full bg-primary/20 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                      <Gift className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-1">Pro Plan</h3>
                    <p className="text-2xl font-bold text-primary mb-1">$25</p>
                    <p className="text-xs text-muted-foreground">per referral/month</p>
                  </div>

                  <div className="rounded-lg border border-border p-4 text-center">
                    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                      <Gift className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-1">Business Plan</h3>
                    <p className="text-2xl font-bold text-primary mb-1">$45</p>
                    <p className="text-xs text-muted-foreground">per referral/month</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="referrals" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="referrals">Referrals</TabsTrigger>
                <TabsTrigger value="materials">Marketing Materials</TabsTrigger>
              </TabsList>

              <TabsContent value="referrals" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Referrals</CardTitle>
                    <CardDescription>Track your referred customers and earnings</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Email</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Plan</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Earnings</th>
                          </tr>
                        </thead>
                        <tbody>
                          {referrals.map((referral) => (
                            <tr
                              key={referral.id}
                              className="border-b border-border hover:bg-accent/50 transition-colors"
                            >
                              <td className="py-4 px-4 font-medium">{referral.name}</td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">{referral.email}</td>
                              <td className="py-4 px-4 text-sm">{referral.date}</td>
                              <td className="py-4 px-4">
                                <Badge variant="outline">{referral.plan}</Badge>
                              </td>
                              <td className="py-4 px-4">
                                <Badge
                                  variant={
                                    referral.status === "active"
                                      ? "default"
                                      : referral.status === "pending"
                                        ? "secondary"
                                        : "outline"
                                  }
                                >
                                  {referral.status}
                                </Badge>
                              </td>
                              <td className="py-4 px-4 font-semibold text-primary">{referral.earnings}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="materials" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Marketing Materials</CardTitle>
                    <CardDescription>Download ready-to-use promotional content</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      {marketingMaterials.map((material, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                        >
                          <div>
                            <h4 className="font-medium mb-1">{material.title}</h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Badge variant="secondary" className="text-xs">
                                {material.type}
                              </Badge>
                              <span>{material.downloads} downloads</span>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 p-4 rounded-lg bg-muted">
                      <h4 className="font-semibold mb-2">Need custom materials?</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Contact our affiliate team for custom banners, landing pages, or promotional content.
                      </p>
                      <Button variant="outline" size="sm">
                        <Mail className="h-4 w-4 mr-2" />
                        Contact Support
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
