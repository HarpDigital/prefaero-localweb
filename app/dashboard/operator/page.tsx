import Link from "next/link"
import { FileText, CheckCircle2, Clock, PoundSterling, Plane, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const stats = [
  { label: "New Enquiries", value: "7", icon: FileText, color: "text-accent" },
  { label: "Quotes Submitted", value: "23", icon: CheckCircle2, color: "text-chart-3" },
  { label: "Awaiting Response", value: "4", icon: Clock, color: "text-chart-4" },
  { label: "Revenue (MTD)", value: "87K", icon: PoundSterling, color: "text-accent" },
]

const newEnquiries = [
  {
    id: "ENQ-2024-010",
    route: "London Luton → Milan Linate",
    date: "18 Mar 2026",
    passengers: 4,
    category: "Midsize+",
    postedAgo: "2h ago",
  },
  {
    id: "ENQ-2024-011",
    route: "London Biggin Hill → Cannes",
    date: "25 Mar 2026",
    passengers: 6,
    category: "Super-Mid",
    postedAgo: "4h ago",
  },
  {
    id: "ENQ-2024-012",
    route: "Edinburgh → Jersey",
    date: "20 Mar 2026",
    passengers: 2,
    category: "Light Jet",
    postedAgo: "6h ago",
  },
]

const activeQuotes = [
  {
    id: "QUO-100",
    enquiryId: "ENQ-2024-008",
    route: "London → Paris",
    aircraft: "Citation XLS+",
    price: "8,900",
    status: "submitted",
    submittedAt: "1 day ago",
  },
  {
    id: "QUO-101",
    enquiryId: "ENQ-2024-007",
    route: "Manchester → Dublin",
    aircraft: "Phenom 300E",
    price: "6,200",
    status: "accepted",
    submittedAt: "3 days ago",
  },
]

const quoteStatusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  submitted: { label: "Submitted", variant: "secondary" },
  accepted: { label: "Accepted", variant: "default" },
  declined: { label: "Declined", variant: "destructive" },
}

export default function OperatorDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Operator Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage enquiries, submit quotes, and track your performance.
        </p>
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

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* New Enquiries */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-serif text-lg">New Enquiries</CardTitle>
            <Link href="/dashboard/operator/enquiries" className="text-sm text-accent hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {newEnquiries.map((enquiry) => (
                <Link
                  key={enquiry.id}
                  href={`/dashboard/operator/enquiries/${enquiry.id}`}
                  className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/10">
                      <Plane className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{enquiry.route}</p>
                      <p className="text-xs text-muted-foreground">
                        {enquiry.date} &middot; {enquiry.passengers} pax &middot; {enquiry.category}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{enquiry.postedAgo}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Quotes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-serif text-lg">My Active Quotes</CardTitle>
            <Link href="/dashboard/operator/quotes" className="text-sm text-accent hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {activeQuotes.map((quote) => (
                <div
                  key={quote.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {quote.route} &middot; {quote.aircraft}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {quote.enquiryId} &middot; GBP {quote.price} &middot; {quote.submittedAt}
                    </p>
                  </div>
                  <Badge variant={quoteStatusConfig[quote.status]?.variant || "secondary"}>
                    {quoteStatusConfig[quote.status]?.label || quote.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
