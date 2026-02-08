import React from "react"
import { DashboardShell } from "@/components/dashboard-shell"

export default function OperatorDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <DashboardShell role="operator">{children}</DashboardShell>
}
