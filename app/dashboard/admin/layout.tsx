import React from "react"
import { DashboardShell } from "@/components/dashboard-shell"

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <DashboardShell role="admin">{children}</DashboardShell>
}
