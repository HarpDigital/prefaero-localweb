"use client"

import React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  LayoutDashboard,
  Send,
  FileText,
  Plane,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Shield,
  Building2,
  BarChart3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
}

const customerNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard/customer", icon: LayoutDashboard },
  { label: "New Enquiry", href: "/dashboard/customer/enquiry/new", icon: Send },
  { label: "My Enquiries", href: "/dashboard/customer/enquiries", icon: FileText },
  { label: "My Quotes", href: "/dashboard/customer/quotes", icon: FileText },
  { label: "Settings", href: "/dashboard/customer/settings", icon: Settings },
]

const operatorNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard/operator", icon: LayoutDashboard },
  { label: "Available Enquiries", href: "/dashboard/operator/enquiries", icon: FileText },
  { label: "My Quotes", href: "/dashboard/operator/quotes", icon: FileText },
  { label: "Fleet", href: "/dashboard/operator/fleet", icon: Plane },
  { label: "Settings", href: "/dashboard/operator/settings", icon: Settings },
]

const adminNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
  { label: "Enquiries", href: "/dashboard/admin/enquiries", icon: FileText },
  { label: "Operators", href: "/dashboard/admin/operators", icon: Building2 },
  { label: "Customers", href: "/dashboard/admin/customers", icon: Users },
  { label: "Reports", href: "/dashboard/admin/reports", icon: BarChart3 },
  { label: "Settings", href: "/dashboard/admin/settings", icon: Settings },
]

function getNavItems(role: string): NavItem[] {
  if (role === "operator") return operatorNav
  if (role === "admin") return adminNav
  return customerNav
}

function getRoleLabel(role: string) {
  if (role === "operator") return "Operator"
  if (role === "admin") return "Admin"
  return "Customer"
}

export function DashboardShell({
  role,
  children,
}: {
  role: "customer" | "operator" | "admin"
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navItems = getNavItems(role)

  return (
    <div className="flex min-h-screen bg-muted">
      {/* Sidebar - Desktop */}
      <aside className="hidden w-64 flex-shrink-0 flex-col bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <Link href="/" className="font-serif text-xl font-bold">
            PrefAero
          </Link>
          <Badge variant="secondary" className="bg-sidebar-accent text-sidebar-accent-foreground text-[10px] uppercase tracking-wider">
            {getRoleLabel(role)}
          </Badge>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4">
          <Separator className="mb-4 bg-sidebar-border" />
          <Link
            href="/auth/login"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-sidebar-foreground/60 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground">
            <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-6">
              <span className="font-serif text-xl font-bold">PrefAero</span>
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="flex flex-1 flex-col gap-1 p-4">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5 text-foreground" />
          </Button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                3
              </span>
            </Button>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              JD
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
