"use client"

import Link from "next/link"
import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function RegisterForm() {
  const searchParams = useSearchParams()
  const defaultRole = searchParams.get("role") || "customer"
  const [role, setRole] = useState(defaultRole)

  return (
    <div className="flex min-h-screen pt-[72px]">
      {/* Left: Branding */}
      <div className="hidden w-1/2 flex-col justify-between bg-primary p-12 lg:flex">
        <div />
        <div>
          <h2 className="font-serif text-4xl font-bold leading-tight text-primary-foreground">
            <span className="text-balance">
              {role === "operator"
                ? "Grow Your Charter Business"
                : "Start Comparing Charter Quotes Today"}
            </span>
          </h2>
          <p className="mt-4 max-w-sm text-primary-foreground/60">
            {role === "operator"
              ? "Join our network of licensed operators and receive qualified charter enquiries."
              : "Create your free account and submit your first enquiry in minutes."}
          </p>
        </div>
        <p className="text-xs text-primary-foreground/30">
          PrefAero Limited. All rights reserved.
        </p>
      </div>

      {/* Right: Form */}
      <div className="flex w-full items-center justify-center px-6 lg:w-1/2">
        <div className="w-full max-w-sm py-12">
          <h1 className="font-serif text-2xl font-bold text-foreground">Create Account</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Register for your PrefAero account.
          </p>

          <div className="mt-8 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <Label>Account Type</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="customer">Customer</SelectItem>
                  <SelectItem value="operator">Aircraft Operator</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="John" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Smith" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>

            {role === "operator" && (
              <>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" placeholder="Your Aviation Ltd" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="aoc">AOC Number</Label>
                  <Input id="aoc" placeholder="UK-AOC-XXXX" />
                </div>
              </>
            )}

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+44 7XXX XXXXXX" />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Create a password" />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input id="confirmPassword" type="password" placeholder="Confirm password" />
            </div>

            <p className="text-xs text-muted-foreground">
              By registering, you agree to our{" "}
              <Link href="/terms" className="text-accent hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-accent hover:underline">
                Privacy Policy
              </Link>
              .
            </p>

            <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              <Link
                href={
                  role === "operator"
                    ? "/dashboard/operator"
                    : "/dashboard/customer"
                }
              >
                Create Account
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href={`/auth/login?role=${role}`}
              className="font-medium text-accent hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  )
}
