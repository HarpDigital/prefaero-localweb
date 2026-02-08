"use client"

import Link from "next/link"
import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

function LoginForm() {
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "customer"
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const roleLabels: Record<string, string> = {
    customer: "Customer",
    operator: "Operator",
    admin: "Admin",
  }

  const dashboardPaths: Record<string, string> = {
    customer: "/dashboard/customer",
    operator: "/dashboard/operator",
    admin: "/dashboard/admin",
  }

  return (
    <div className="flex min-h-screen pt-[72px]">
      {/* Left: Branding */}
      <div className="hidden w-1/2 flex-col justify-between bg-primary p-12 lg:flex">
        <div />
        <div>
          <h2 className="font-serif text-4xl font-bold leading-tight text-primary-foreground">
            <span className="text-balance">
              {role === "operator"
                ? "Access Your Operator Dashboard"
                : role === "admin"
                  ? "Admin Portal"
                  : "Welcome Back to PrefAero"}
            </span>
          </h2>
          <p className="mt-4 max-w-sm text-primary-foreground/60">
            {role === "operator"
              ? "Quote on charter enquiries and manage your fleet."
              : role === "admin"
                ? "Manage the platform, users, and enquiries."
                : "Check your charter quotes and manage your bookings."}
          </p>
        </div>
        <p className="text-xs text-primary-foreground/30">
          PrefAero Limited. All rights reserved.
        </p>
      </div>

      {/* Right: Form */}
      <div className="flex w-full items-center justify-center px-6 lg:w-1/2">
        <div className="w-full max-w-sm py-12">
          <h1 className="font-serif text-2xl font-bold text-foreground">
            {roleLabels[role]} Sign In
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter your credentials to access your dashboard.
          </p>

          <div className="mt-8 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/auth/forgot-password" className="text-xs text-accent hover:underline">
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href={dashboardPaths[role] || "/dashboard/customer"}>Sign In</Link>
            </Button>
          </div>

          {role !== "admin" && (
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {"Don't have an account? "}
              <Link
                href={`/auth/register${role === "operator" ? "?role=operator" : ""}`}
                className="font-medium text-accent hover:underline"
              >
                Register
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
