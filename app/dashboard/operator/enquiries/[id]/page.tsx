"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useState, useEffect, useCallback, useRef } from "react"
import { ArrowLeft, MapPin, Calendar, Users, Clock, Plane, Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getEnquiry } from "@/lib/api/enquiries"
import { getAircraft } from "@/lib/api/aircraft"
import {
  createQuote,
  uploadQuoteImages,
  MAX_QUOTE_IMAGES,
  type CreateQuoteData,
} from "@/lib/api/quotes"
import type { Enquiry } from "@/lib/api/enquiries"
import type { Aircraft } from "@/lib/api/aircraft"
import { isApiError } from "@/lib/api/client"

const fallbackEnquiry = {
  id: 0,
  from: "London Luton",
  to: "Milan Linate",
  date: "18 Mar 2026",
  time: "09:00",
  passengers: 4,
  notes: "Business trip. No special requirements.",
  postedAgo: "2h ago",
}

export default function OperatorEnquiryDetailPage() {
  const params = useParams()
  const enquiryId = params?.id ? Number(params.id) : 0

  const [submitted, setSubmitted] = useState(false)
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null)
  const [displayEnquiry, setDisplayEnquiry] = useState(fallbackEnquiry)
  const [aircraftList, setAircraftList] = useState<Aircraft[]>([])
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [aircraftId, setAircraftId] = useState<string>("")
  const [totalPrice, setTotalPrice] = useState("")
  const [estimatedFlightTime, setEstimatedFlightTime] = useState("")
  const [validUntil, setValidUntil] = useState("")
  const [flightCost, setFlightCost] = useState("")
  const [fuelCost, setFuelCost] = useState("")
  const [airportFees, setAirportFees] = useState("")
  const [crewCost, setCrewCost] = useState("")
  const [operatorNotes, setOperatorNotes] = useState("")

  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [previewUrls, setPreviewUrls] = useState<string[]>([])
  const previewUrlsRef = useRef<string[]>([])
  previewUrlsRef.current = previewUrls
  useEffect(() => {
    return () => {
      previewUrlsRef.current.forEach((u) => URL.revokeObjectURL(u))
    }
  }, [])

  useEffect(() => {
    if (enquiryId) {
      getEnquiry(enquiryId).then((res) => {
        if (res.success && res.enquiry) {
          setEnquiry(res.enquiry)
          const legs = res.enquiry.legs
          const first = legs?.[0]
          if (first) {
            setDisplayEnquiry({
              id: res.enquiry.id,
              from: first.from_airport || "—",
              to: first.to_airport || "—",
              date: first.flight_date || "—",
              time: first.preferred_time || "—",
              passengers: res.enquiry.passengers ?? first.passengers ?? 0,
              notes: res.enquiry.notes ?? undefined,
              postedAgo: "—",
            })
          }
        }
      })
      getAircraft().then((res) => {
        if (res.success && res.aircraft) setAircraftList(res.aircraft)
      })
    }
  }, [enquiryId])

  const addFiles = useCallback((files: FileList | null) => {
    if (!files?.length) return
    const next: File[] = []
    const allowed = ["image/jpeg", "image/png", "image/webp"]
    for (let i = 0; i < files.length && selectedFiles.length + next.length < MAX_QUOTE_IMAGES; i++) {
      const f = files[i]
      if (allowed.includes(f.type)) next.push(f)
    }
    if (next.length === 0) return
    const newList = [...selectedFiles, ...next].slice(0, MAX_QUOTE_IMAGES)
    setSelectedFiles(newList)
    setPreviewUrls((prev) => {
      const added = next.map((f) => URL.createObjectURL(f))
      return [...prev, ...added].slice(0, MAX_QUOTE_IMAGES)
    })
  }, [selectedFiles.length])

  const removeFile = useCallback((index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
    setPreviewUrls((prev) => {
      const url = prev[index]
      if (url) URL.revokeObjectURL(url)
      return prev.filter((_, i) => i !== index)
    })
  }, [])

  const handleSubmit = async () => {
    setSubmitError(null)
    setUploadError(null)
    if (!enquiryId || !aircraftId || !totalPrice.trim()) {
      setSubmitError("Please select an aircraft and enter a total price.")
      return
    }
    const numPrice = parseFloat(totalPrice)
    if (Number.isNaN(numPrice) || numPrice <= 0) {
      setSubmitError("Please enter a valid total price.")
      return
    }
    setIsSubmitting(true)
    const data: CreateQuoteData = {
      enquiry_id: enquiryId,
      aircraft_id: Number(aircraftId),
      total_price: numPrice,
      currency: "GBP",
      flight_cost: flightCost ? parseFloat(flightCost) || undefined : undefined,
      fuel_cost: fuelCost ? parseFloat(fuelCost) || undefined : undefined,
      airport_fees: airportFees ? parseFloat(airportFees) || undefined : undefined,
      crew_cost: crewCost ? parseFloat(crewCost) || undefined : undefined,
      estimated_flight_time: estimatedFlightTime.trim() || undefined,
      operator_notes: operatorNotes.trim() || undefined,
    }
    const res = await createQuote(data)
    if (isApiError(res)) {
      setSubmitError(res.message)
      setIsSubmitting(false)
      return
    }
    const quoteId = res.quote_id
    if (selectedFiles.length > 0) {
      const upRes = await uploadQuoteImages(quoteId, selectedFiles)
      if (isApiError(upRes)) {
        setUploadError(upRes.message)
        setSubmitted(true)
        setIsSubmitting(false)
        return
      }
    }
    setSubmitted(true)
    setIsSubmitting(false)
  }

  const canAddMore = selectedFiles.length < MAX_QUOTE_IMAGES

  return (
    <div className="flex flex-col gap-8">
      <Link
        href="/dashboard/operator/enquiries"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Enquiries
      </Link>

      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-serif text-2xl font-bold text-foreground">
              {displayEnquiry.from} → {displayEnquiry.to}
            </h1>
            <Badge>Open</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {enquiryId ? `Enquiry #${enquiryId}` : displayEnquiry.postedAgo}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Enquiry Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">From</p>
                <p className="text-sm font-medium text-card-foreground">{displayEnquiry.from}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">To</p>
                <p className="text-sm font-medium text-card-foreground">{displayEnquiry.to}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Date</p>
                <p className="text-sm font-medium text-card-foreground">{displayEnquiry.date}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Time</p>
                <p className="text-sm font-medium text-card-foreground">{displayEnquiry.time}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Passengers</p>
                <p className="text-sm font-medium text-card-foreground">{displayEnquiry.passengers}</p>
              </div>
            </div>
          </div>
          {displayEnquiry.notes && (
            <div className="mt-6 rounded-md bg-muted p-4">
              <p className="text-xs font-medium text-muted-foreground">Customer Notes</p>
              <p className="mt-1 text-sm text-card-foreground">{displayEnquiry.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {submitted ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-4 p-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
              <Plane className="h-8 w-8 text-accent" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-card-foreground">
              Quote Submitted
            </h3>
            <p className="text-muted-foreground">
              Your quote has been sent to the customer. You will be notified when they respond.
            </p>
            {uploadError && (
              <p className="text-sm text-amber-600">
                Quote was saved but some images could not be uploaded: {uploadError}
              </p>
            )}
            <Button asChild variant="outline" className="mt-2 bg-transparent">
              <Link href="/dashboard/operator/enquiries">Browse More Enquiries</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Submit Your Quote</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex max-w-2xl flex-col gap-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label>Aircraft</Label>
                  <Select value={aircraftId} onValueChange={setAircraftId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select aircraft" />
                    </SelectTrigger>
                    <SelectContent>
                      {aircraftList.map((a) => (
                        <SelectItem key={a.id} value={String(a.id)}>
                          {a.type} ({a.registration})
                        </SelectItem>
                      ))}
                      {aircraftList.length === 0 && (
                        <SelectItem value="none" disabled>
                          No aircraft in fleet
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Total Price (GBP)</Label>
                  <Input
                    type="number"
                    placeholder="e.g. 14800"
                    value={totalPrice}
                    onChange={(e) => setTotalPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <Label>Estimated Flight Time</Label>
                  <Input
                    placeholder="e.g. 2h 10m"
                    value={estimatedFlightTime}
                    onChange={(e) => setEstimatedFlightTime(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Quote Valid Until</Label>
                  <Input
                    type="date"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Price Breakdown</Label>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs text-muted-foreground">Flight Cost</span>
                    <Input
                      type="number"
                      placeholder="0"
                      value={flightCost}
                      onChange={(e) => setFlightCost(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs text-muted-foreground">Fuel</span>
                    <Input
                      type="number"
                      placeholder="0"
                      value={fuelCost}
                      onChange={(e) => setFuelCost(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs text-muted-foreground">Airport Fees</span>
                    <Input
                      type="number"
                      placeholder="0"
                      value={airportFees}
                      onChange={(e) => setAirportFees(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs text-muted-foreground">Crew</span>
                    <Input
                      type="number"
                      placeholder="0"
                      value={crewCost}
                      onChange={(e) => setCrewCost(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Aircraft photos (optional, max {MAX_QUOTE_IMAGES})</Label>
                <p className="text-xs text-muted-foreground">
                  JPEG, PNG or WebP. Up to 5MB each. First image is shown as thumbnail to the customer.
                </p>
                {canAddMore && (
                  <label className="mt-2 flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-input px-4 py-3 text-sm text-muted-foreground hover:bg-muted/50">
                    <Upload className="h-4 w-4" />
                    <span>Add photos</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        addFiles(e.target.files)
                        e.target.value = ""
                      }}
                    />
                  </label>
                )}
                {previewUrls.length > 0 && (
                  <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {previewUrls.map((url, i) => (
                      <div
                        key={url}
                        className="relative aspect-square overflow-hidden rounded-md border bg-muted"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={url}
                          alt={`Preview ${i + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeFile(i)}
                          className="absolute right-1 top-1 rounded-full bg-destructive/90 p-1 text-destructive-foreground hover:bg-destructive"
                          aria-label="Remove photo"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Additional Notes</Label>
                <Textarea
                  rows={3}
                  placeholder="Any additional information about your quote, catering options, etc."
                  value={operatorNotes}
                  onChange={(e) => setOperatorNotes(e.target.value)}
                />
              </div>

              {submitError && (
                <p className="text-sm text-destructive">{submitError}</p>
              )}
              <Button
                className="self-start bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={handleSubmit}
                disabled={isSubmitting || !aircraftId || !totalPrice.trim()}
              >
                {isSubmitting ? "Submitting…" : "Submit Quote"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
