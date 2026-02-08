"use client"

import { useState } from "react"
import { CalendarIcon, PlaneTakeoff, PlaneLanding, Users, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface Leg {
  id: string
  from: string
  to: string
  date: string
  time: string
  passengers: string
}

export function EnquiryForm({ variant = "hero" }: { variant?: "hero" | "page" }) {
  const [tripType, setTripType] = useState<"one-way" | "return" | "multi-leg">("one-way")
  const [legs, setLegs] = useState<Leg[]>([
    { id: "1", from: "", to: "", date: "", time: "", passengers: "" },
  ])
  const [notes, setNotes] = useState("")

  const addLeg = () => {
    setLegs([
      ...legs,
      { id: Date.now().toString(), from: "", to: "", date: "", time: "", passengers: "" },
    ])
  }

  const removeLeg = (id: string) => {
    if (legs.length > 1) {
      setLegs(legs.filter((l) => l.id !== id))
    }
  }

  const updateLeg = (id: string, field: keyof Leg, value: string) => {
    setLegs(legs.map((l) => (l.id === id ? { ...l, [field]: value } : l)))
  }

  const isHero = variant === "hero"

  return (
    <div
      className={
        isHero
          ? "rounded-lg border border-border bg-card/95 p-6 shadow-xl backdrop-blur-md"
          : "rounded-lg border border-border bg-card p-8"
      }
    >
      {isHero && (
        <h2 className="mb-6 font-serif text-xl font-semibold text-card-foreground">
          Request a Charter Quote
        </h2>
      )}

      <div className="flex flex-col gap-6">
        {/* Trip Type */}
        <div className="flex flex-col gap-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Trip Type
          </Label>
          <Select
            value={tripType}
            onValueChange={(v) => {
              setTripType(v as "one-way" | "return" | "multi-leg")
              if (v === "one-way") setLegs([legs[0]])
              if (v === "return" && legs.length < 2)
                setLegs([
                  legs[0],
                  { id: "return", from: legs[0].to, to: legs[0].from, date: "", time: "", passengers: legs[0].passengers },
                ])
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="one-way">One Way</SelectItem>
              <SelectItem value="return">Return</SelectItem>
              <SelectItem value="multi-leg">Multi-Leg</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Legs */}
        {legs.map((leg, index) => (
          <div key={leg.id} className="flex flex-col gap-4 rounded-md border border-border/50 bg-muted/30 p-4">
            {legs.length > 1 && (
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Leg {index + 1}
                </span>
                {tripType === "multi-leg" && legs.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLeg(leg.id)}
                    className="text-muted-foreground transition-colors hover:text-destructive"
                    aria-label="Remove leg"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <PlaneTakeoff className="h-3.5 w-3.5" /> From
                </Label>
                <Input
                  placeholder="e.g. London Luton"
                  value={leg.from}
                  onChange={(e) => updateLeg(leg.id, "from", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <PlaneLanding className="h-3.5 w-3.5" /> To
                </Label>
                <Input
                  placeholder="e.g. Nice Cote d'Azur"
                  value={leg.to}
                  onChange={(e) => updateLeg(leg.id, "to", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <Label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarIcon className="h-3.5 w-3.5" /> Date
                </Label>
                <Input
                  type="date"
                  value={leg.date}
                  onChange={(e) => updateLeg(leg.id, "date", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-muted-foreground">Preferred Time</Label>
                <Input
                  type="time"
                  value={leg.time}
                  onChange={(e) => updateLeg(leg.id, "time", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Users className="h-3.5 w-3.5" /> Passengers
                </Label>
                <Input
                  type="number"
                  min="1"
                  max="19"
                  placeholder="1"
                  value={leg.passengers}
                  onChange={(e) => updateLeg(leg.id, "passengers", e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}

        {/* Add Leg */}
        {tripType === "multi-leg" && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addLeg}
            className="self-start bg-transparent"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Leg
          </Button>
        )}

        {/* Notes */}
        {!isHero && (
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-muted-foreground">
              Special Requests or Notes
            </Label>
            <Textarea
              placeholder="e.g. Catering preferences, pets on board, luggage requirements..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        )}

        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          Submit Enquiry
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Your enquiry will be sent to multiple vetted operators for competitive quotes.
        </p>
      </div>
    </div>
  )
}
