"use client"

import { useState } from "react"
import { Plane, Plus, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const fleet = [
  {
    id: "1",
    registration: "G-ZENJ",
    type: "Citation XLS+",
    category: "Midsize Jet",
    seats: 8,
    yearOfManufacture: 2019,
    baseAirport: "London Luton",
    status: "available",
  },
  {
    id: "2",
    registration: "G-SAXN",
    type: "Phenom 300E",
    category: "Light Jet",
    seats: 6,
    yearOfManufacture: 2021,
    baseAirport: "London Biggin Hill",
    status: "available",
  },
  {
    id: "3",
    registration: "G-CHRX",
    type: "Challenger 350",
    category: "Super-Mid Jet",
    seats: 10,
    yearOfManufacture: 2020,
    baseAirport: "London Farnborough",
    status: "maintenance",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  available: { label: "Available", variant: "default" },
  maintenance: { label: "In Maintenance", variant: "secondary" },
  chartered: { label: "On Charter", variant: "outline" },
}

export default function OperatorFleetPage() {
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Fleet Management</h1>
          <p className="text-sm text-muted-foreground">
            Manage your aircraft fleet and availability.
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="mr-2 h-4 w-4" /> Add Aircraft
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-serif">Add New Aircraft</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4 pt-2">
              <div className="flex flex-col gap-1.5">
                <Label>Registration</Label>
                <Input placeholder="e.g. G-ABCD" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Aircraft Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="citation-xls">Citation XLS+</SelectItem>
                    <SelectItem value="phenom-300e">Phenom 300E</SelectItem>
                    <SelectItem value="challenger-350">Challenger 350</SelectItem>
                    <SelectItem value="legacy-500">Legacy 500</SelectItem>
                    <SelectItem value="global-6000">Global 6000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label>Seats</Label>
                  <Input type="number" placeholder="8" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Year</Label>
                  <Input type="number" placeholder="2020" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Base Airport</Label>
                <Input placeholder="e.g. London Luton" />
              </div>
              <Button
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => setDialogOpen(false)}
              >
                Add Aircraft
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {fleet.map((aircraft) => (
          <Card key={aircraft.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Plane className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">{aircraft.type}</p>
                    <p className="text-xs text-muted-foreground">{aircraft.registration}</p>
                  </div>
                </div>
                <Badge variant={statusConfig[aircraft.status]?.variant || "secondary"}>
                  {statusConfig[aircraft.status]?.label || aircraft.status}
                </Badge>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4 border-t border-border pt-4">
                <div>
                  <p className="text-xs text-muted-foreground">Category</p>
                  <p className="text-sm font-medium text-card-foreground">{aircraft.category}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Seats</p>
                  <p className="flex items-center gap-1 text-sm font-medium text-card-foreground">
                    <Users className="h-3 w-3" /> {aircraft.seats}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Year</p>
                  <p className="text-sm font-medium text-card-foreground">{aircraft.yearOfManufacture}</p>
                </div>
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                Based at {aircraft.baseAirport}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
