import Link from "next/link"
import { Send, FileText, Clock, CheckCircle2, AlertCircle, Plane } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const stats = [
  { label: "Active Enquiries", value: "3", icon: Send, color: "text-accent" },
  { label: "Quotes Received", value: "8", icon: FileText, color: "text-chart-3" },
  { label: "Pending Review", value: "2", icon: Clock, color: "text-chart-4" },
  { label: "Flights Booked", value: "5", icon: CheckCircle2, color: "text-chart-3" },
]

const recentEnquiries = [
  {
    id: "ENQ-2024-001",
    route: "London Luton → Nice",
    date: "15 Mar 2026",
    passengers: 4,
    status: "quotes_received",
    quotesCount: 3,
  },
  {
    id: "ENQ-2024-002",
    route: "London Farnborough → Geneva",
    date: "22 Mar 2026",
    passengers: 6,
    status: "pending",
    quotesCount: 0,
  },
  {
    id: "ENQ-2024-003",
    route: "Manchester → Ibiza",
    date: "1 Apr 2026",
    passengers: 8,
    status: "quotes_received",
    quotesCount: 5,
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "Pending", variant: "secondary" },
  quotes_received: { label: "Quotes Received", variant: "default" },
  booked: { label: "Booked", variant: "default" },
  expired: { label: "Expired", variant: "destructive" },
}

export default function CustomerDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">
            Welcome back, John
          </h1>
          <p className="text-sm text-muted-foreground">
            Here is an overview of your charter enquiries and quotes.
          </p>
        </div>
        <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/dashboard/customer/enquiry/new">
            <Send className="mr-2 h-4 w-4" /> New Enquiry
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Enquiries */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-serif text-lg">Recent Enquiries</CardTitle>
          <Link href="/dashboard/customer/enquiries" className="text-sm text-accent hover:underline">
            View all
          </Link>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            {recentEnquiries.map((enquiry) => (
              <Link
                key={enquiry.id}
                href={`/dashboard/customer/enquiries/${enquiry.id}`}
                className="flex flex-col gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/10">
                    <Plane className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">{enquiry.route}</p>
                    <p className="text-xs text-muted-foreground">
                      {enquiry.id} &middot; {enquiry.date} &middot; {enquiry.passengers} pax
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {enquiry.quotesCount > 0 && (
                    <span className="text-xs text-muted-foreground">
                      {enquiry.quotesCount} quotes
                    </span>
                  )}
                  <Badge variant={statusConfig[enquiry.status]?.variant || "secondary"}>
                    {statusConfig[enquiry.status]?.label || enquiry.status}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
