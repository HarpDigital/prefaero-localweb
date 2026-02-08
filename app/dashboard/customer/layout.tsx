import React from "react"
import { DashboardShell } from "@/components/dashboard-shell"

export default function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <DashboardShell role="customer">{children}</DashboardShell>
}
