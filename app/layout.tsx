import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
})

const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Content Comprehension CoPilot - Premium SaaS Platform for Content Intelligence",
  description:
    "Transform your content strategy with AI-powered analysis, optimization, and insights. Enterprise-grade SaaS platform trusted by thousands of content creators.",
  keywords: ["AI content analysis", "content optimization", "SEO tools", "content intelligence", "SaaS platform"],
  authors: [{ name: "Content Comprehension CoPilot" }],
  creator: "Content Comprehension CoPilot",
  publisher: "Content Comprehension CoPilot",
  metadataBase: new URL("https://ai-content-analyzer.vercel.app"),
  openGraph: {
    title: "Content Comprehension CoPilot - Premium SaaS Platform",
    description: "Transform your content strategy with AI-powered analysis and optimization",
    type: "website",
    locale: "en_US",
    siteName: "Content Comprehension CoPilot",
  },
  twitter: {
    card: "summary_large_image",
    title: "Content Comprehension CoPilot",
    description: "Transform your content strategy with AI-powered analysis",
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2563EB" },
    { media: "(prefers-color-scheme: dark)", color: "#1E40AF" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} antialiased custom-scrollbar`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
