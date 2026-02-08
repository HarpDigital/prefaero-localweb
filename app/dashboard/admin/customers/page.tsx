import { Users } from "lucide-react"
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

const customers = [
  {
    id: "1",
    name: "James Wilson",
    email: "j.wilson@example.com",
    phone: "+44 7700 900001",
    enquiries: 5,
    bookings: 2,
    totalSpend: "47,200",
    status: "active",
    joinedAt: "Jan 2025",
  },
  {
    id: "2",
    name: "Sarah Chen",
    email: "s.chen@example.com",
    phone: "+44 7700 900002",
    enquiries: 3,
    bookings: 1,
    totalSpend: "18,500",
    status: "active",
    joinedAt: "Mar 2025",
  },
  {
    id: "3",
    name: "Michael Brown",
    email: "m.brown@example.com",
    phone: "+44 7700 900003",
    enquiries: 12,
    bookings: 8,
    totalSpend: "142,800",
    status: "active",
    joinedAt: "Nov 2024",
  },
  {
    id: "4",
    name: "Emma Davies",
    email: "e.davies@example.com",
    phone: "+44 7700 900004",
    enquiries: 1,
    bookings: 0,
    totalSpend: "0",
    status: "active",
    joinedAt: "Feb 2026",
  },
  {
    id: "5",
    name: "Robert Taylor",
    email: "r.taylor@example.com",
    phone: "+44 7700 900005",
    enquiries: 2,
    bookings: 0,
    totalSpend: "0",
    status: "inactive",
    joinedAt: "Jul 2025",
  },
]

export default function AdminCustomersPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Customers</h1>
        <p className="text-sm text-muted-foreground">
          View and manage registered customers.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="hidden md:table-cell">Phone</TableHead>
                <TableHead className="text-center">Enquiries</TableHead>
                <TableHead className="text-center">Bookings</TableHead>
                <TableHead className="text-right">Total Spend</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
                        <Users className="h-4 w-4 text-accent" />
                      </div>
                      <span className="font-medium">{customer.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{customer.email}</TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">{customer.phone}</TableCell>
                  <TableCell className="text-center">{customer.enquiries}</TableCell>
                  <TableCell className="text-center">{customer.bookings}</TableCell>
                  <TableCell className="text-right font-medium">
                    {customer.totalSpend !== "0" ? `GBP ${customer.totalSpend}` : "-"}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={customer.status === "active" ? "default" : "secondary"}>
                      {customer.status === "active" ? "Active" : "Inactive"}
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
