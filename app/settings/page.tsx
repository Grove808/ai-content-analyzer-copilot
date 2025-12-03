"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { PremiumCard, CardContent } from "@/components/premium-card"
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ErrorBoundary } from "@/components/error-boundary"
import { User, Bell, Shield, CreditCard, Palette, Save } from "lucide-react"
import { useState } from "react"

export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(false)
  const [marketingEmails, setMarketingEmails] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Header />

        <div className="flex flex-1">
          <Sidebar />

          <main className="flex-1 p-6 md:p-8 bg-gradient-to-br from-background via-background to-accent/5 custom-scrollbar">
            <div className="max-w-5xl mx-auto space-y-8">
              <div className="glass-card rounded-card p-6 shadow-premium">
                <h1 className="text-4xl font-bold text-balance tracking-tight">Settings</h1>
                <p className="text-muted-foreground mt-2 text-lg leading-relaxed">
                  Manage your account preferences and application settings
                </p>
              </div>

              <Tabs defaultValue="profile" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 h-auto p-1 glass-card">
                  <TabsTrigger value="profile" className="gap-2 h-12 hover-scale data-[state=active]:shadow-glow">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">Profile</span>
                  </TabsTrigger>
                  <TabsTrigger value="notifications" className="gap-2 h-12 hover-scale data-[state=active]:shadow-glow">
                    <Bell className="h-4 w-4" />
                    <span className="hidden sm:inline">Notifications</span>
                  </TabsTrigger>
                  <TabsTrigger value="security" className="gap-2 h-12 hover-scale data-[state=active]:shadow-glow">
                    <Shield className="h-4 w-4" />
                    <span className="hidden sm:inline">Security</span>
                  </TabsTrigger>
                  <TabsTrigger value="billing" className="gap-2 h-12 hover-scale data-[state=active]:shadow-glow">
                    <CreditCard className="h-4 w-4" />
                    <span className="hidden sm:inline">Billing</span>
                  </TabsTrigger>
                  <TabsTrigger value="appearance" className="gap-2 h-12 hover-scale data-[state=active]:shadow-glow">
                    <Palette className="h-4 w-4" />
                    <span className="hidden sm:inline">Appearance</span>
                  </TabsTrigger>
                </TabsList>

                {/* Profile Tab */}
                <TabsContent value="profile" className="space-y-6 animate-in fade-in-50">
                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Profile Information</CardTitle>
                      <CardDescription className="text-base">
                        Update your personal information and profile details
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center gap-6">
                        <div className="h-24 w-24 rounded-full gradient-primary flex items-center justify-center shadow-glow hover-scale transition-all cursor-pointer">
                          <User className="h-12 w-12 text-white" />
                        </div>
                        <div>
                          <Button variant="outline" size="lg" className="hover-scale bg-transparent">
                            Change Avatar
                          </Button>
                          <p className="text-sm text-muted-foreground mt-2">JPG, PNG or GIF. Max size 2MB</p>
                        </div>
                      </div>

                      <Separator />

                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="first-name">First Name</Label>
                          <Input id="first-name" placeholder="John" defaultValue="John" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="last-name">Last Name</Label>
                          <Input id="last-name" placeholder="Doe" defaultValue="Doe" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="john@example.com" defaultValue="john@example.com" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company</Label>
                        <Input id="company" placeholder="Your company name" defaultValue="Acme Corp" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="role">Role</Label>
                        <Select defaultValue="content-writer">
                          <SelectTrigger id="role">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="content-writer">Content Writer</SelectItem>
                            <SelectItem value="marketer">Marketer</SelectItem>
                            <SelectItem value="seo-specialist">SEO Specialist</SelectItem>
                            <SelectItem value="manager">Manager</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button className="w-full sm:w-auto">
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                    </CardContent>
                  </PremiumCard>
                </TabsContent>

                {/* Notifications Tab */}
                <TabsContent value="notifications" className="space-y-6 animate-in fade-in-50">
                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Notification Preferences</CardTitle>
                      <CardDescription className="text-base">
                        Choose how you want to be notified about updates
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="email-notifications" className="text-base font-semibold">
                            Email Notifications
                          </Label>
                          <p className="text-sm text-muted-foreground">Receive email updates about your analyses</p>
                        </div>
                        <Switch
                          id="email-notifications"
                          checked={emailNotifications}
                          onCheckedChange={setEmailNotifications}
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="push-notifications" className="text-base font-semibold">
                            Push Notifications
                          </Label>
                          <p className="text-sm text-muted-foreground">Get push notifications on your devices</p>
                        </div>
                        <Switch
                          id="push-notifications"
                          checked={pushNotifications}
                          onCheckedChange={setPushNotifications}
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="marketing-emails" className="text-base font-semibold">
                            Marketing Emails
                          </Label>
                          <p className="text-sm text-muted-foreground">Receive tips, tutorials, and product updates</p>
                        </div>
                        <Switch id="marketing-emails" checked={marketingEmails} onCheckedChange={setMarketingEmails} />
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <Label className="text-base font-semibold">Analysis Notifications</Label>
                        <div className="space-y-3 pl-4">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="analysis-complete"
                              defaultChecked
                              className="rounded border-border"
                            />
                            <label htmlFor="analysis-complete" className="text-sm">
                              When analysis is complete
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="weekly-summary"
                              defaultChecked
                              className="rounded border-border"
                            />
                            <label htmlFor="weekly-summary" className="text-sm">
                              Weekly performance summary
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" id="recommendations" className="rounded border-border" />
                            <label htmlFor="recommendations" className="text-sm">
                              New recommendations available
                            </label>
                          </div>
                        </div>
                      </div>

                      <Button className="w-full sm:w-auto">
                        <Save className="h-4 w-4 mr-2" />
                        Save Preferences
                      </Button>
                    </CardContent>
                  </PremiumCard>
                </TabsContent>

                {/* Security Tab */}
                <TabsContent value="security" className="space-y-6 animate-in fade-in-50">
                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Password</CardTitle>
                      <CardDescription className="text-base">
                        Change your password to keep your account secure
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input id="confirm-password" type="password" />
                      </div>
                      <Button>Update Password</Button>
                    </CardContent>
                  </PremiumCard>

                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Two-Factor Authentication</CardTitle>
                      <CardDescription className="text-base">
                        Add an extra layer of security to your account
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Two-factor authentication is currently disabled</p>
                          <p className="text-sm text-muted-foreground mt-1">Enable 2FA for enhanced security</p>
                        </div>
                        <Button variant="outline" size="lg" className="hover-scale bg-transparent">
                          Enable 2FA
                        </Button>
                      </div>
                    </CardContent>
                  </PremiumCard>

                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Active Sessions</CardTitle>
                      <CardDescription className="text-base">
                        Manage your active sessions across devices
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
                        <div>
                          <p className="font-medium">Chrome on Windows</p>
                          <p className="text-sm text-muted-foreground">Current session • New York, US</p>
                        </div>
                        <Button variant="outline" size="lg" className="hover-scale bg-transparent" disabled>
                          Current
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
                        <div>
                          <p className="font-medium">Safari on iPhone</p>
                          <p className="text-sm text-muted-foreground">Last active 2 hours ago • New York, US</p>
                        </div>
                        <Button variant="outline" size="lg" className="hover-scale bg-transparent">
                          Revoke
                        </Button>
                      </div>
                    </CardContent>
                  </PremiumCard>
                </TabsContent>

                {/* Billing Tab */}
                <TabsContent value="billing" className="space-y-6 animate-in fade-in-50">
                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Current Plan</CardTitle>
                      <CardDescription className="text-base">
                        Manage your subscription and billing information
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="p-6 bg-primary/5 rounded-lg border-2 border-primary/20">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold">Pro Plan</h3>
                            <p className="text-sm text-muted-foreground">Billed monthly</p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-primary">$29</p>
                            <p className="text-sm text-muted-foreground">per month</p>
                          </div>
                        </div>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                            Unlimited analyses
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                            Advanced AI insights
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                            Priority support
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                            API access
                          </li>
                        </ul>
                        <div className="flex gap-2 mt-6">
                          <Button variant="outline" className="flex-1 bg-transparent hover-scale">
                            Change Plan
                          </Button>
                          <Button variant="outline" className="flex-1 bg-transparent hover-scale">
                            Cancel Subscription
                          </Button>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h4 className="font-semibold mb-4">Payment Method</h4>
                        <div className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-14 bg-gradient-to-br from-primary to-secondary rounded flex items-center justify-center text-white text-xs font-bold">
                              VISA
                            </div>
                            <div>
                              <p className="font-medium">•••• •••• •••• 4242</p>
                              <p className="text-sm text-muted-foreground">Expires 12/2025</p>
                            </div>
                          </div>
                          <Button variant="outline" size="lg" className="hover-scale bg-transparent">
                            Update
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </PremiumCard>

                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Billing History</CardTitle>
                      <CardDescription className="text-base">View your past invoices and payments</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { date: "Jan 1, 2025", amount: "$29.00", status: "Paid" },
                          { date: "Dec 1, 2024", amount: "$29.00", status: "Paid" },
                          { date: "Nov 1, 2024", amount: "$29.00", status: "Paid" },
                        ].map((invoice, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                            <div>
                              <p className="font-medium">{invoice.date}</p>
                              <p className="text-sm text-muted-foreground">{invoice.amount}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-green-600 font-medium">{invoice.status}</span>
                              <Button variant="ghost" size="lg" className="hover-scale">
                                Download
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </PremiumCard>
                </TabsContent>

                {/* Appearance Tab */}
                <TabsContent value="appearance" className="space-y-6 animate-in fade-in-50">
                  <PremiumCard hover>
                    <CardHeader>
                      <CardTitle className="text-2xl tracking-tight">Theme</CardTitle>
                      <CardDescription className="text-base">
                        Customize the appearance of the application
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="dark-mode" className="text-base font-semibold">
                            Dark Mode
                          </Label>
                          <p className="text-sm text-muted-foreground">Switch between light and dark themes</p>
                        </div>
                        <Switch id="dark-mode" checked={darkMode} onCheckedChange={setDarkMode} />
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <Label>Color Theme</Label>
                        <div className="grid grid-cols-3 gap-3">
                          <button className="h-20 rounded-lg border-2 border-primary bg-primary/10 flex items-center justify-center hover-scale">
                            <div className="text-center">
                              <div className="h-4 w-4 rounded-full bg-primary mx-auto mb-1"></div>
                              <p className="text-xs font-medium">Blue</p>
                            </div>
                          </button>
                          <button className="h-20 rounded-lg border-2 border-border hover:border-primary/50 bg-accent/50 flex items-center justify-center transition-colors hover-scale">
                            <div className="text-center">
                              <div className="h-4 w-4 rounded-full bg-green-500 mx-auto mb-1"></div>
                              <p className="text-xs font-medium">Green</p>
                            </div>
                          </button>
                          <button className="h-20 rounded-lg border-2 border-border hover:border-primary/50 bg-accent/50 flex items-center justify-center transition-colors hover-scale">
                            <div className="text-center">
                              <div className="h-4 w-4 rounded-full bg-purple-500 mx-auto mb-1"></div>
                              <p className="text-xs font-medium">Purple</p>
                            </div>
                          </button>
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <Label htmlFor="font-size">Font Size</Label>
                        <Select defaultValue="medium">
                          <SelectTrigger id="font-size">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="small">Small</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="large">Large</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button className="w-full sm:w-auto">
                        <Save className="h-4 w-4 mr-2" />
                        Save Appearance
                      </Button>
                    </CardContent>
                  </PremiumCard>
                </TabsContent>
              </Tabs>
            </div>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}
