"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { CommandMenu } from "@/components/command-menu"
import { LogoIcon } from "@/components/logo-icon"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 glass-card shadow-sm">
      <nav className="container flex h-16 items-center justify-between px-4 gap-4">
        <div className="flex items-center gap-2 hover-scale cursor-pointer">
          <div className="rounded-lg gradient-primary p-1.5">
            <LogoIcon className="h-4 w-4 text-white" />
          </div>
          <Link href="/" className="text-lg font-bold text-foreground tracking-tight">
            Content Comprehension CoPilot
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild className="hover-scale">
            <Link href="/">Home</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="hover-scale">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="hover-scale">
            <Link href="/analyze">Analyze</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="hover-scale">
            <Link href="/settings">Settings</Link>
          </Button>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <CommandMenu />
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild className="hover-scale">
            <Link href="/dashboard">Sign In</Link>
          </Button>
          <Button size="sm" asChild className="shadow-glow hover-scale">
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="hover-scale"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-16 left-0 right-0 glass-card border-b border-border md:hidden animate-in slide-in-from-top-2 shadow-lg">
            <div className="container flex flex-col gap-2 p-4">
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link href="/">Home</Link>
              </Button>
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link href="/analyze">Analyze</Link>
              </Button>
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link href="/settings">Settings</Link>
              </Button>
              <div className="flex flex-col gap-2 pt-2 border-t border-border">
                <Button variant="ghost" asChild className="w-full">
                  <Link href="/dashboard">Sign In</Link>
                </Button>
                <Button asChild className="w-full shadow-glow">
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
