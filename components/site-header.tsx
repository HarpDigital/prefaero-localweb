"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Aircraft Choices", href: "/aircraft" },
  { name: "How PrefAero Works", href: "/how-prefaero-works" },
  { name: "Why Choose PrefAero?", href: "/why-choose-prefaero" },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-2xl font-bold tracking-tight text-primary-foreground">
            PrefAero
          </span>
        </Link>

        {/* Desktop Nav and Actions */}
        <div className="hidden flex-1 items-center justify-between lg:flex">
          {/* Navigation + Get a Quote grouped together */}
          <div className="flex items-center gap-8">
            <nav className="flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium tracking-wide text-primary-foreground/80 transition-colors hover:text-accent"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            {/* CTA Button */}
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/auth/register">Get a Quote</Link>
            </Button>
          </div>

          {/* Login Buttons Section - separate group */}
          <div className="flex items-center gap-2 rounded-lg border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-1.5">
            <span className="text-xs font-medium text-primary-foreground/60">Login:</span>
            <Button asChild variant="ghost" size="sm" className="h-7 text-xs text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-accent">
              <Link href="/auth/login?role=customer">Customer</Link>
            </Button>
            <div className="h-4 w-px bg-primary-foreground/20" />
            <Button asChild variant="ghost" size="sm" className="h-7 text-xs text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-accent">
              <Link href="/auth/login?role=operator">Operator</Link>
            </Button>
          </div>
        </div>

        {/* Mobile toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto text-primary-foreground hover:bg-primary-foreground/10 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-primary-foreground/10 bg-primary px-6 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-primary-foreground/80 hover:text-accent"
                onClick={() => setMobileOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-primary-foreground/10 pt-4">
              <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/auth/register">Get a Quote</Link>
              </Button>
              <div>
                <p className="mb-2 text-xs font-medium text-primary-foreground/60">Login</p>
                <div className="flex flex-col gap-2">
                  <Button asChild variant="ghost" size="sm" className="justify-start text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-accent">
                    <Link href="/auth/login?role=customer">Customer</Link>
                  </Button>
                  <Button asChild variant="ghost" size="sm" className="justify-start text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-accent">
                    <Link href="/auth/login?role=operator">Operator</Link>
                  </Button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
