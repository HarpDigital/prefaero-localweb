import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TrendingUp, FileText, PoundSterling, Users, Plane } from "lucide-react"

const monthlyData = [
  { month: "Sep", enquiries: 78, quotes: 156, bookings: 23, revenue: 42 },
  { month: "Oct", enquiries: 92, quotes: 184, bookings: 31, revenue: 56 },
  { month: "Nov", enquiries: 105, quotes: 215, bookings: 38, revenue: 68 },
  { month: "Dec", enquiries: 89, quotes: 178, bookings: 28, revenue: 51 },
  { month: "Jan", enquiries: 115, quotes: 242, bookings: 42, revenue: 78 },
  { month: "Feb", enquiries: 128, quotes: 268, bookings: 48, revenue: 87 },
]

const topRoutes = [
  { route: "London → Nice", count: 45, revenue: "67,500" },
  { route: "London → Geneva", count: 38, revenue: "58,200" },
  { route: "London → Paris", count: 35, revenue: "31,500" },
  { route: "Manchester → Ibiza", count: 28, revenue: "39,200" },
  { route: "London → Dubai", count: 22, revenue: "88,000" },
]

const topOperators = [
  { name: "Saxon Air Charter", quotes: 92, acceptRate: "34%", revenue: "128,400" },
  { name: "Zenith Aviation", quotes: 48, acceptRate: "42%", revenue: "94,200" },
  { name: "Air Charter Service", quotes: 67, acceptRate: "28%", revenue: "87,600" },
]

export default function AdminReportsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Reports</h1>
        <p className="text-sm text-muted-foreground">
          Platform analytics and performance metrics.
        </p>
      </div>

      {/* Monthly Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Monthly Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Month</TableHead>
                <TableHead className="text-right">Enquiries</TableHead>
                <TableHead className="text-right">Quotes</TableHead>
                <TableHead className="text-right">Bookings</TableHead>
                <TableHead className="text-right">Revenue (K)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {monthlyData.map((row) => (
                <TableRow key={row.month}>
                  <TableCell className="font-medium">{row.month} 2026</TableCell>
                  <TableCell className="text-right">{row.enquiries}</TableCell>
                  <TableCell className="text-right">{row.quotes}</TableCell>
                  <TableCell className="text-right">{row.bookings}</TableCell>
                  <TableCell className="text-right font-medium text-accent">{row.revenue}K</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Top Routes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-serif text-lg">
              <Plane className="h-5 w-5 text-accent" /> Top Routes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {topRoutes.map((route, index) => (
                <div key={route.route} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{route.route}</p>
                      <p className="text-xs text-muted-foreground">{route.count} bookings</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-card-foreground">
                    GBP {route.revenue}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Operators */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-serif text-lg">
              <TrendingUp className="h-5 w-5 text-accent" /> Top Operators
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {topOperators.map((op, index) => (
                <div key={op.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{op.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {op.quotes} quotes &middot; {op.acceptRate} accept rate
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-card-foreground">
                    GBP {op.revenue}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
