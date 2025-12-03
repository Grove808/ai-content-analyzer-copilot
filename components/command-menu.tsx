"use client"

import { useEffect, useState } from "react"
import { Command } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"

const shortcuts = [
  { name: "Dashboard", url: "/dashboard", icon: "📊" },
  { name: "Analyze Content", url: "/analyze", icon: "🔍" },
  { name: "Reports", url: "/reports/1", icon: "📄" },
  { name: "Settings", url: "/settings", icon: "⚙️" },
  { name: "Affiliates", url: "/affiliates", icon: "💼" },
]

export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const filteredShortcuts = shortcuts.filter((shortcut) => shortcut.name.toLowerCase().includes(search.toLowerCase()))

  const handleSelect = (url: string) => {
    setOpen(false)
    setSearch("")
    router.push(url)
  }

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-40 lg:w-64 hover-scale bg-transparent"
        onClick={() => setOpen(true)}
      >
        <Command className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-0 gap-0 max-w-2xl">
          <div className="flex items-center border-b px-4">
            <Command className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <Input
              placeholder="Type to search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-0 focus-visible:ring-0 h-11"
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto p-2">
            {filteredShortcuts.length === 0 ? (
              <div className="py-6 text-center text-sm text-muted-foreground">No results found.</div>
            ) : (
              <div className="space-y-1">
                {filteredShortcuts.map((shortcut) => (
                  <button
                    key={shortcut.url}
                    onClick={() => handleSelect(shortcut.url)}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-accent transition-colors"
                  >
                    <span className="text-xl">{shortcut.icon}</span>
                    <span className="font-medium">{shortcut.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
