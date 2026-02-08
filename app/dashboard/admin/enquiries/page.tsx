import { Plane } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const enquiries = [
  {
    id: "ENQ-2024-015",
    route: "London Stansted → Dubai",
    customer: "James Wilson",
    email: "j.wilson@example.com",
    date: "6 Mar 2026",
    flightDate: "20 Mar 2026",
    passengers: 8,
    status: "pending",
    quotesCount: 0,
  },
  {
    id: "ENQ-2024-014",
    route: "Manchester → Nice",
    customer: "Sarah Chen",
    email: "s.chen@example.com",
    date: "5 Mar 2026",
    flightDate: "15 Mar 2026",
    passengers: 4,
    status: "quotes_received",
    quotesCount: 3,
  },
  {
    id: "ENQ-2024-013",
    route: "London Luton → New York Teterboro",
    customer: "Michael Brown",
    email: "m.brown@example.com",
    date: "4 Mar 2026",
    flightDate: "25 Mar 2026",
    passengers: 6,
    status: "booked",
    quotesCount: 5,
  },
  {
    id: "ENQ-2024-012",
    route: "Edinburgh → Jersey",
    customer: "Emma Davies",
    email: "e.davies@example.com",
    date: "4 Mar 2026",
    flightDate: "20 Mar 2026",
    passengers: 2,
    status: "pending",
    quotesCount: 0,
  },
  {
    id: "ENQ-2024-011",
    route: "London Biggin Hill → Cannes",
    customer: "Robert Taylor",
    email: "r.taylor@example.com",
    date: "3 Mar 2026",
    flightDate: "25 Mar 2026",
    passengers: 6,
    status: "quotes_received",
    quotesCount: 4,
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "Pending", variant: "secondary" },
  quotes_received: { label: "Quotes Received", variant: "default" },
  booked: { label: "Booked", variant: "default" },
  expired: { label: "Expired", variant: "destructive" },
}

export default function AdminEnquiriesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">All Enquiries</h1>
        <p className="text-sm text-muted-foreground">
          View and manage all customer charter enquiries on the platform.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Route</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Flight Date</TableHead>
                <TableHead className="text-center">Pax</TableHead>
                <TableHead className="text-center">Quotes</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enquiries.map((enquiry) => (
                <TableRow key={enquiry.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Plane className="hidden h-4 w-4 text-accent md:block" />
                      <div>
                        <p className="font-medium">{enquiry.route}</p>
                        <p className="text-xs text-muted-foreground">{enquiry.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{enquiry.customer}</p>
                    <p className="text-xs text-muted-foreground">{enquiry.email}</p>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{enquiry.flightDate}</TableCell>
                  <TableCell className="text-center">{enquiry.passengers}</TableCell>
                  <TableCell className="text-center">{enquiry.quotesCount}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={statusConfig[enquiry.status]?.variant || "secondary"}>
                      {statusConfig[enquiry.status]?.label || enquiry.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
