import Link from "next/link"
import { Plane, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const enquiries = [
  {
    id: "ENQ-2024-010",
    route: "London Luton → Milan Linate",
    date: "18 Mar 2026",
    passengers: 4,
    category: "Midsize+",
    postedAgo: "2h ago",
    quotesSubmitted: 2,
    status: "open",
  },
  {
    id: "ENQ-2024-011",
    route: "London Biggin Hill → Cannes",
    date: "25 Mar 2026",
    passengers: 6,
    category: "Super-Mid",
    postedAgo: "4h ago",
    quotesSubmitted: 1,
    status: "open",
  },
  {
    id: "ENQ-2024-012",
    route: "Edinburgh → Jersey",
    date: "20 Mar 2026",
    passengers: 2,
    category: "Light Jet",
    postedAgo: "6h ago",
    quotesSubmitted: 0,
    status: "open",
  },
  {
    id: "ENQ-2024-009",
    route: "London Farnborough → Zurich",
    date: "12 Mar 2026",
    passengers: 5,
    category: "Midsize",
    postedAgo: "1d ago",
    quotesSubmitted: 4,
    status: "quoted",
  },
  {
    id: "ENQ-2024-008",
    route: "London → Paris Le Bourget",
    date: "10 Mar 2026",
    passengers: 3,
    category: "Light Jet",
    postedAgo: "2d ago",
    quotesSubmitted: 3,
    status: "quoted",
  },
]

export default function OperatorEnquiriesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Available Enquiries
        </h1>
        <p className="text-sm text-muted-foreground">
          Browse and quote on active charter enquiries from customers.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="flex flex-col divide-y divide-border">
            {enquiries.map((enquiry) => (
              <Link
                key={enquiry.id}
                href={`/dashboard/operator/enquiries/${enquiry.id}`}
                className="flex flex-col gap-3 p-6 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/10">
                    <Plane className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">{enquiry.route}</p>
                    <p className="text-xs text-muted-foreground">
                      {enquiry.id} &middot; {enquiry.date} &middot; {enquiry.passengers} pax &middot; {enquiry.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-muted-foreground">{enquiry.postedAgo}</span>
                  <span className="text-xs text-muted-foreground">
                    {enquiry.quotesSubmitted} quotes
                  </span>
                  <Badge variant={enquiry.status === "open" ? "default" : "secondary"}>
                    {enquiry.status === "open" ? "Open" : "Quoted"}
                  </Badge>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
