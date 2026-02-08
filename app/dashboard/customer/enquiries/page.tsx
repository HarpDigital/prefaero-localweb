import Link from "next/link"
import { Plane, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const enquiries = [
  {
    id: "ENQ-2024-001",
    route: "London Luton → Nice Cote d'Azur",
    date: "15 Mar 2026",
    passengers: 4,
    status: "quotes_received",
    quotesCount: 3,
    createdAt: "28 Feb 2026",
  },
  {
    id: "ENQ-2024-002",
    route: "London Farnborough → Geneva",
    date: "22 Mar 2026",
    passengers: 6,
    status: "pending",
    quotesCount: 0,
    createdAt: "1 Mar 2026",
  },
  {
    id: "ENQ-2024-003",
    route: "Manchester → Ibiza",
    date: "1 Apr 2026",
    passengers: 8,
    status: "quotes_received",
    quotesCount: 5,
    createdAt: "2 Mar 2026",
  },
  {
    id: "ENQ-2024-004",
    route: "London Stansted → Mykonos",
    date: "10 May 2026",
    passengers: 2,
    status: "booked",
    quotesCount: 4,
    createdAt: "15 Feb 2026",
  },
  {
    id: "ENQ-2024-005",
    route: "Edinburgh → Dublin",
    date: "5 Jan 2026",
    passengers: 3,
    status: "expired",
    quotesCount: 2,
    createdAt: "20 Dec 2025",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "Pending", variant: "secondary" },
  quotes_received: { label: "Quotes Received", variant: "default" },
  booked: { label: "Booked", variant: "default" },
  expired: { label: "Expired", variant: "destructive" },
}

export default function CustomerEnquiriesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">My Enquiries</h1>
          <p className="text-sm text-muted-foreground">
            View and manage all your charter enquiries.
          </p>
        </div>
        <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/dashboard/customer/enquiry/new">
            <Send className="mr-2 h-4 w-4" /> New Enquiry
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="flex flex-col divide-y divide-border">
            {enquiries.map((enquiry) => (
              <Link
                key={enquiry.id}
                href={`/dashboard/customer/enquiries/${enquiry.id}`}
                className="flex flex-col gap-3 p-6 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between"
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
                <div className="flex items-center gap-4">
                  <span className="text-xs text-muted-foreground">
                    Submitted {enquiry.createdAt}
                  </span>
                  {enquiry.quotesCount > 0 && (
                    <span className="text-xs font-medium text-foreground">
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
