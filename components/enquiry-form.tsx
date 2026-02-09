"use client"

import { useState, useEffect } from "react"
import { CalendarIcon, PlaneTakeoff, PlaneLanding, Users, Plus, Trash2, Mail, User, Phone, PawPrint, Luggage } from "lucide-react"
import { format } from "date-fns"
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
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { AirportInput } from "@/components/airport-input"

interface Leg {
  id: string
  from: string
  to: string
  date: Date | undefined
  time: string
  passengers: string
  pets: string
  holdLuggage: string
  notes?: string
}

export function EnquiryForm({ variant = "hero" }: { variant?: "hero" | "page" }) {
  const [tripType, setTripType] = useState<"one-way" | "return" | "multi-leg">("one-way")
  const [legs, setLegs] = useState<Leg[]>([
    { id: "1", from: "", to: "", date: undefined, time: "", passengers: "", pets: "0", holdLuggage: "0", notes: "" },
  ])
  const [notes, setNotes] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [confirmEmail, setConfirmEmail] = useState("")

  const addLeg = () => {
    setLegs([
      ...legs,
      { id: Date.now().toString(), from: "", to: "", date: undefined, time: "", passengers: "", pets: "0", holdLuggage: "0", notes: "" },
    ])
  }

  const removeLeg = (id: string) => {
    if (legs.length > 1) {
      setLegs(legs.filter((l) => l.id !== id))
    }
  }

  const updateLeg = (id: string, field: keyof Leg, value: string | Date | undefined) => {
    setLegs(prevLegs => {
      const updatedLegs = prevLegs.map((l) => (l.id === id ? { ...l, [field]: value } : l))
      
      const currentIndex = updatedLegs.findIndex(l => l.id === id)
      
      // For return trips, auto-reverse airports on the return leg
      if (tripType === "return" && currentIndex === 0 && updatedLegs.length === 2) {
        if (field === "from") {
          updatedLegs[1] = { ...updatedLegs[1], to: value as string }
        } else if (field === "to") {
          updatedLegs[1] = { ...updatedLegs[1], from: value as string }
        }
      }
      
      // For multi-leg, auto-populate next leg's departure with current leg's arrival
      if (field === "to" && tripType === "multi-leg") {
        if (currentIndex !== -1 && currentIndex < updatedLegs.length - 1) {
          const nextLeg = updatedLegs[currentIndex + 1]
          if (!nextLeg.from || nextLeg.from === "") {
            updatedLegs[currentIndex + 1] = { ...nextLeg, from: value as string }
          }
        }
      }
      
      return updatedLegs
    })
  }

  const isHero = variant === "hero"

  return (
    <div
      className={
        isHero
          ? "rounded-lg bg-accent p-8"
          : "rounded-lg border border-border bg-card p-8"
      }
    >
      {isHero && (
        <h2 className="mb-6 font-serif text-2xl font-semibold text-accent-foreground text-center">
          Request a Charter Quote
        </h2>
      )}

      <div className="flex flex-col gap-6">
        {/* Trip Type */}
        <div className="flex flex-col gap-3">
          <Label className={isHero ? "text-xs font-semibold uppercase tracking-wider text-accent-foreground/70" : "text-xs font-semibold uppercase tracking-wider text-muted-foreground"}>
            Trip Type
          </Label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setTripType("one-way")
                if (legs.length > 0) setLegs([legs[0]])
              }}
              className={`flex-1 min-w-[100px] rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                tripType === "one-way"
                  ? isHero
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary text-primary-foreground"
                  : isHero
                  ? "bg-accent-foreground/10 text-accent-foreground hover:bg-accent-foreground/20"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              One Way
            </button>
            <button
              type="button"
              onClick={() => {
                setTripType("return")
                if (legs.length < 2) {
                  // Create return leg with reversed airports from first leg
                  const returnLeg = {
                    id: "return",
                    from: legs[0]?.to || "",
                    to: legs[0]?.from || "",
                    date: undefined,
                    time: "",
                    passengers: legs[0]?.passengers || "",
                    pets: legs[0]?.pets || "0",
                    holdLuggage: legs[0]?.holdLuggage || "0",
                    notes: ""
                  }
                  setLegs([legs[0], returnLeg])
                } else if (legs.length === 2) {
                  // Update existing second leg with reversed airports
                  const updatedReturnLeg = {
                    ...legs[1],
                    from: legs[0]?.to || legs[1].from,
                    to: legs[0]?.from || legs[1].to,
                    passengers: legs[0]?.passengers || legs[1].passengers,
                    pets: legs[0]?.pets || legs[1].pets,
                    holdLuggage: legs[0]?.holdLuggage || legs[1].holdLuggage,
                    notes: legs[1].notes || ""
                  }
                  setLegs([legs[0], updatedReturnLeg])
                }
              }}
              className={`flex-1 min-w-[100px] rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                tripType === "return"
                  ? isHero
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary text-primary-foreground"
                  : isHero
                  ? "bg-accent-foreground/10 text-accent-foreground hover:bg-accent-foreground/20"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Return
            </button>
            <button
              type="button"
              onClick={() => {
                setTripType("multi-leg")
              }}
              className={`flex-1 min-w-[100px] rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                tripType === "multi-leg"
                  ? isHero
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary text-primary-foreground"
                  : isHero
                  ? "bg-accent-foreground/10 text-accent-foreground hover:bg-accent-foreground/20"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Multi-Leg
            </button>
          </div>
        </div>

        {/* Legs */}
        {legs.map((leg, index) => (
          <div key={leg.id} className={`flex flex-col gap-4 rounded-md p-4 ${isHero ? "border border-accent-foreground/20 bg-accent-foreground/10" : "border border-border/50 bg-muted/30"}`}>
            {legs.length > 1 && (
              <div className="flex items-center justify-between">
                <span className={`text-xs font-semibold uppercase tracking-wider ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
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

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label className={`flex items-center gap-1.5 text-xs ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                  <PlaneTakeoff className="h-3.5 w-3.5" /> From
                </Label>
                <AirportInput
                  placeholder="e.g. London Luton (LTN / EGGW)"
                  value={leg.from}
                  onChange={(value) => updateLeg(leg.id, "from", value)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className={`flex items-center gap-1.5 text-xs ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                  <PlaneLanding className="h-3.5 w-3.5" /> To
                </Label>
                <AirportInput
                  placeholder="e.g. Nice Côte d'Azur (NCE / LFMN)"
                  value={leg.to}
                  onChange={(value) => updateLeg(leg.id, "to", value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label className={`flex items-center gap-1.5 text-xs whitespace-nowrap ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                  <CalendarIcon className="h-3.5 w-3.5" /> Date
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !leg.date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {leg.date ? format(leg.date, "dd/MM/yyyy") : <span>dd/mm/yyyy</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={leg.date}
                      onSelect={(date) => updateLeg(leg.id, "date", date)}
                      disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className={`text-xs whitespace-nowrap ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>Time</Label>
                <Input
                  type="time"
                  value={leg.time}
                  onChange={(e) => updateLeg(leg.id, "time", e.target.value)}
                  className="w-full"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className={`flex items-center gap-1.5 text-xs whitespace-nowrap ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                  <Users className="h-3.5 w-3.5" /> Passengers
                </Label>
                <Input
                  type="number"
                  min="0"
                  max="500"
                  placeholder="0"
                  value={leg.passengers}
                  onChange={(e) => {
                    const val = e.target.value
                    if (val === "" || (Number(val) >= 0 && Number(val) <= 500)) {
                      updateLeg(leg.id, "passengers", val)
                    }
                  }}
                  className="w-full"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className={`flex items-center gap-1.5 text-xs whitespace-nowrap ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                  <PawPrint className="h-3.5 w-3.5" /> Pets
                </Label>
                <Input
                  type="number"
                  min="0"
                  max="99"
                  placeholder="0"
                  value={leg.pets}
                  onChange={(e) => {
                    const val = e.target.value
                    if (val === "" || (Number(val) >= 0 && Number(val) <= 99 && val.length <= 2)) {
                      updateLeg(leg.id, "pets", val)
                    }
                  }}
                  className="w-full"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className={`flex items-center gap-1.5 text-xs whitespace-nowrap ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                  <Luggage className="h-3.5 w-3.5" /> Luggage
                </Label>
                <Input
                  type="number"
                  min="0"
                  max="99"
                  placeholder="0"
                  value={leg.holdLuggage}
                  onChange={(e) => {
                    const val = e.target.value
                    if (val === "" || (Number(val) >= 0 && Number(val) <= 99 && val.length <= 2)) {
                      updateLeg(leg.id, "holdLuggage", val)
                    }
                  }}
                  className="w-full"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className={`text-xs ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                Additional Requirements
              </Label>
              <Textarea
                placeholder="Any other requirements for your trip"
                value={leg.notes || ""}
                onChange={(e) => {
                  const target = e.target
                  updateLeg(leg.id, "notes", target.value)
                  // Auto-resize
                  target.style.height = 'auto'
                  target.style.height = target.scrollHeight + 'px'
                }}
                onFocus={(e) => {
                  // Set initial height on focus
                  e.target.style.height = 'auto'
                  e.target.style.height = e.target.scrollHeight + 'px'
                }}
                rows={1}
                maxLength={500}
                className="resize-none overflow-hidden min-h-[40px]"
              />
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

        {/* Contact Information */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className={`flex items-center gap-1.5 text-xs ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
              <User className="h-3.5 w-3.5" /> Name <span className="text-red-500">*</span>
            </Label>
            <Input
              type="text"
              placeholder="e.g. John Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={50}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className={`flex items-center gap-1.5 text-xs ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
              <Phone className="h-3.5 w-3.5" /> Telephone
            </Label>
            <Input
              type="tel"
              placeholder="e.g. +44 20 1234 5678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={30}
            />
          </div>
        </div>

        {/* Email Fields */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className={`flex items-center gap-1.5 text-xs ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
              <Mail className="h-3.5 w-3.5" /> Email <span className="text-red-500">*</span>
            </Label>
            <Input
              type="email"
              placeholder="e.g. john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={50}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className={`flex items-center gap-1.5 text-xs ${isHero ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
              <Mail className="h-3.5 w-3.5" /> Confirm Email <span className="text-red-500">*</span>
            </Label>
            <Input
              type="email"
              placeholder="Re-enter your email"
              value={confirmEmail}
              onChange={(e) => setConfirmEmail(e.target.value)}
              maxLength={50}
              required
              className={confirmEmail && email !== confirmEmail ? "border-red-500" : ""}
            />
          </div>
        </div>
        {confirmEmail && email !== confirmEmail && (
          <p className="text-xs text-red-500 -mt-2">Email addresses do not match</p>
        )}

        <div className="flex justify-center">
          <Button 
            className="w-1/2 bg-muted text-accent hover:bg-primary hover:text-primary-foreground transition-colors"
            disabled={!name || !email || !confirmEmail || email !== confirmEmail}
          >
            Submit Enquiry
          </Button>
        </div>

        <p className="text-center text-xs text-accent-foreground/70">
          Your enquiry will be sent to multiple vetted operators for competitive quotes.
        </p>
      </div>
    </div>
  )
}
