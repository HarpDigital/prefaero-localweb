import { Plane } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

const quotes = [
  {
    id: "QUO-100",
    enquiryId: "ENQ-2024-008",
    route: "London → Paris Le Bourget",
    aircraft: "Citation XLS+",
    price: "8,900",
    status: "submitted",
    submittedAt: "3 Mar 2026",
    flightDate: "10 Mar 2026",
  },
  {
    id: "QUO-101",
    enquiryId: "ENQ-2024-007",
    route: "Manchester → Dublin",
    aircraft: "Phenom 300E",
    price: "6,200",
    status: "accepted",
    submittedAt: "1 Mar 2026",
    flightDate: "8 Mar 2026",
  },
  {
    id: "QUO-102",
    enquiryId: "ENQ-2024-005",
    route: "London → Amsterdam",
    aircraft: "Citation CJ4",
    price: "7,500",
    status: "declined",
    submittedAt: "25 Feb 2026",
    flightDate: "5 Mar 2026",
  },
  {
    id: "QUO-103",
    enquiryId: "ENQ-2024-009",
    route: "London Farnborough → Zurich",
    aircraft: "Challenger 350",
    price: "18,200",
    status: "submitted",
    submittedAt: "4 Mar 2026",
    flightDate: "12 Mar 2026",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  submitted: { label: "Awaiting Response", variant: "secondary" },
  accepted: { label: "Accepted", variant: "default" },
  declined: { label: "Declined", variant: "destructive" },
}

export default function OperatorQuotesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">My Quotes</h1>
        <p className="text-sm text-muted-foreground">
          Track the status of all quotes you have submitted.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {quotes.map((quote) => (
          <Card key={quote.id}>
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <Plane className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">{quote.route}</p>
                    <p className="text-sm text-muted-foreground">
                      {quote.aircraft} &middot; {quote.enquiryId}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Submitted {quote.submittedAt} &middot; Flight {quote.flightDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-lg font-bold text-card-foreground">GBP {quote.price}</p>
                  <Badge variant={statusConfig[quote.status]?.variant || "secondary"}>
                    {statusConfig[quote.status]?.label || quote.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
