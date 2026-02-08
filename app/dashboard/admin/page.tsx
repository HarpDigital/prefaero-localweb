import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  FileText,
  Users,
  Building2,
  PoundSterling,
  TrendingUp,
  AlertCircle,
  Plane,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const stats = [
  { label: "Total Enquiries", value: "1,247", icon: FileText, color: "text-accent", change: "+12%" },
  { label: "Active Operators", value: "52", icon: Building2, color: "text-chart-3", change: "+3" },
  { label: "Registered Customers", value: "3,891", icon: Users, color: "text-chart-4", change: "+87" },
  { label: "Platform Revenue", value: "324K", icon: PoundSterling, color: "text-accent", change: "+18%" },
]

const recentEnquiries = [
  { id: "ENQ-2024-015", route: "London → Dubai", customer: "James Wilson", status: "pending", date: "6 Mar 2026" },
  { id: "ENQ-2024-014", route: "Manchester → Nice", customer: "Sarah Chen", status: "quotes_received", date: "5 Mar 2026" },
  { id: "ENQ-2024-013", route: "London → New York", customer: "Michael Brown", status: "booked", date: "4 Mar 2026" },
  { id: "ENQ-2024-012", route: "Edinburgh → Jersey", customer: "Emma Davies", status: "pending", date: "4 Mar 2026" },
]

const pendingOperators = [
  { name: "Atlantic Air Charter", aoc: "UK-AOC-5678", submittedAt: "3 Mar 2026" },
  { name: "Meridian Jets", aoc: "UK-AOC-9012", submittedAt: "1 Mar 2026" },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "Pending", variant: "secondary" },
  quotes_received: { label: "Quotes Received", variant: "default" },
  booked: { label: "Booked", variant: "default" },
}

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Platform overview and management.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-chart-3">
                <TrendingUp className="h-3.5 w-3.5" />
                {stat.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Recent Enquiries */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-serif text-lg">Recent Enquiries</CardTitle>
            <Link href="/dashboard/admin/enquiries" className="text-sm text-accent hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {recentEnquiries.map((enquiry) => (
                <div
                  key={enquiry.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/10">
                      <Plane className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{enquiry.route}</p>
                      <p className="text-xs text-muted-foreground">
                        {enquiry.id} &middot; {enquiry.customer} &middot; {enquiry.date}
                      </p>
                    </div>
                  </div>
                  <Badge variant={statusConfig[enquiry.status]?.variant || "secondary"}>
                    {statusConfig[enquiry.status]?.label || enquiry.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Operator Approvals */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-serif text-lg">Pending Approvals</CardTitle>
            <Badge variant="destructive" className="flex items-center gap-1">
              <AlertCircle className="h-3 w-3" /> {pendingOperators.length}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {pendingOperators.map((op) => (
                <div key={op.aoc} className="rounded-lg border border-border p-4">
                  <p className="text-sm font-medium text-card-foreground">{op.name}</p>
                  <p className="text-xs text-muted-foreground">
                    AOC: {op.aoc} &middot; Applied {op.submittedAt}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                      Approve
                    </Button>
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
