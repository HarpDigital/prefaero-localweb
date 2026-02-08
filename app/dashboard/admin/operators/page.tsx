import { Building2, Shield, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const operators = [
  {
    id: "1",
    name: "Zenith Aviation Ltd",
    aoc: "UK-AOC-1234",
    email: "ops@zenithaviation.co.uk",
    aircraftCount: 3,
    totalQuotes: 48,
    rating: 4.8,
    status: "approved",
    joinedAt: "Jan 2025",
  },
  {
    id: "2",
    name: "Saxon Air Charter",
    aoc: "UK-AOC-2345",
    email: "charter@saxonair.com",
    aircraftCount: 5,
    totalQuotes: 92,
    rating: 4.6,
    status: "approved",
    joinedAt: "Feb 2025",
  },
  {
    id: "3",
    name: "Atlantic Air Charter",
    aoc: "UK-AOC-5678",
    email: "info@atlanticair.co.uk",
    aircraftCount: 2,
    totalQuotes: 0,
    rating: 0,
    status: "pending",
    joinedAt: "Mar 2026",
  },
  {
    id: "4",
    name: "Meridian Jets",
    aoc: "UK-AOC-9012",
    email: "ops@meridianjets.com",
    aircraftCount: 4,
    totalQuotes: 0,
    rating: 0,
    status: "pending",
    joinedAt: "Mar 2026",
  },
  {
    id: "5",
    name: "Revoked Air Services",
    aoc: "UK-AOC-0000",
    email: "info@revokedair.com",
    aircraftCount: 1,
    totalQuotes: 15,
    rating: 2.1,
    status: "suspended",
    joinedAt: "Jun 2025",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  approved: { label: "Approved", variant: "default" },
  pending: { label: "Pending Review", variant: "secondary" },
  suspended: { label: "Suspended", variant: "destructive" },
}

export default function AdminOperatorsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Operators</h1>
        <p className="text-sm text-muted-foreground">
          Manage aircraft operators on the platform.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {operators.map((op) => (
          <Card key={op.id}>
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <Building2 className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-card-foreground">{op.name}</p>
                      <Badge variant={statusConfig[op.status]?.variant || "secondary"}>
                        {statusConfig[op.status]?.label || op.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      AOC: {op.aoc} &middot; {op.email}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {op.aircraftCount} aircraft &middot; {op.totalQuotes} quotes submitted &middot;
                      {op.rating > 0 ? ` Rating: ${op.rating}/5` : " No ratings yet"} &middot;
                      Joined {op.joinedAt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {op.status === "pending" && (
                    <>
                      <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        <Shield className="mr-1.5 h-3.5 w-3.5" /> Approve
                      </Button>
                      <Button size="sm" variant="outline">
                        Reject
                      </Button>
                    </>
                  )}
                  {op.status === "approved" && (
                    <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive/10 bg-transparent">
                      <AlertCircle className="mr-1.5 h-3.5 w-3.5" /> Suspend
                    </Button>
                  )}
                  {op.status === "suspended" && (
                    <Button size="sm" variant="outline">
                      Reinstate
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
