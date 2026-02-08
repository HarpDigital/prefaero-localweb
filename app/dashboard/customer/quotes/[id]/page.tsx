"use client"

import Link from "next/link"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { ArrowLeft, Plane } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getQuote, getQuoteImageUrl, acceptQuote, declineQuote, type Quote } from "@/lib/api/quotes"
import { isApiError } from "@/lib/api/client"

export default function CustomerQuoteDetailPage() {
  const params = useParams()
  const router = useRouter()
  const quoteId = params?.id ? Number(params.id) : 0

  const [quote, setQuote] = useState<Quote | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)
  const [accepting, setAccepting] = useState(false)
  const [declining, setDeclining] = useState(false)

  useEffect(() => {
    if (!quoteId) {
      setLoading(false)
      return
    }
    getQuote(quoteId)
      .then((res) => {
        if (isApiError(res)) {
          setError(res.message)
          return
        }
        if (res.quote) setQuote(res.quote)
      })
      .finally(() => setLoading(false))
  }, [quoteId])

  const handleAccept = async () => {
    if (!quoteId) return
    setActionError(null)
    setAccepting(true)
    const res = await acceptQuote(quoteId)
    setAccepting(false)
    if (isApiError(res)) {
      setActionError(res.message)
      return
    }
    router.push("/dashboard/customer/quotes")
    router.refresh()
  }

  const handleDecline = async () => {
    if (!quoteId) return
    setActionError(null)
    setDeclining(true)
    const res = await declineQuote(quoteId)
    setDeclining(false)
    if (isApiError(res)) {
      setActionError(res.message)
      return
    }
    router.push("/dashboard/customer/quotes")
    router.refresh()
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-8">
        <Link
          href="/dashboard/customer/quotes"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Quotes
        </Link>
        <p className="text-muted-foreground">Loading quote…</p>
      </div>
    )
  }

  if (error || !quote) {
    return (
      <div className="flex flex-col gap-8">
        <Link
          href="/dashboard/customer/quotes"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Quotes
        </Link>
        <p className="text-destructive">{error || "Quote not found."}</p>
      </div>
    )
  }

  const images = quote.images ?? []
  const statusConfig: Record<string, string> = {
    submitted: "Awaiting your decision",
    accepted: "Accepted",
    declined: "Declined",
    expired: "Expired",
  }

  return (
    <div className="flex flex-col gap-8">
      <Link
        href="/dashboard/customer/quotes"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Quotes
      </Link>

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-serif text-2xl font-bold text-foreground">
              {quote.operator_name} &middot; {quote.aircraft_type}
            </h1>
            <Badge>{statusConfig[quote.status] ?? quote.status}</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Enquiry #{quote.enquiry_id} &middot; Quote #{quote.id}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-2xl font-bold text-card-foreground">
            {quote.currency} {Number(quote.total_price).toLocaleString()}
          </p>
          {quote.status === "submitted" && (
            <>
              <Button
                size="sm"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={handleAccept}
                disabled={accepting || declining}
              >
                {accepting ? "Accepting…" : "Accept Quote"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleDecline}
                disabled={accepting || declining}
              >
                {declining ? "Declining…" : "Decline"}
              </Button>
            </>
          )}
        </div>
      </div>

      {actionError && (
        <p className="text-sm text-destructive">{actionError}</p>
      )}

      {/* Aircraft photos */}
      {images.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Aircraft photos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {images.map((img) => (
                <div
                  key={img.id}
                  className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-muted"
                >
                  <Image
                    src={getQuoteImageUrl(img.id)}
                    alt=""
                    fill
                    className="object-cover"
                    unoptimized
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quote details */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Quote details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="flex items-start gap-3">
              <Plane className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Aircraft</p>
                <p className="text-sm font-medium text-card-foreground">
                  {quote.aircraft_type} {quote.registration && `(${quote.registration})`}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div>
                <p className="text-xs text-muted-foreground">Category</p>
                <p className="text-sm font-medium text-card-foreground">{quote.category ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div>
                <p className="text-xs text-muted-foreground">Seats</p>
                <p className="text-sm font-medium text-card-foreground">{quote.seats ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div>
                <p className="text-xs text-muted-foreground">Estimated flight time</p>
                <p className="text-sm font-medium text-card-foreground">
                  {quote.estimated_flight_time ?? "—"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div>
                <p className="text-xs text-muted-foreground">Valid until</p>
                <p className="text-sm font-medium text-card-foreground">
                  {quote.valid_until ? new Date(quote.valid_until).toLocaleString() : "—"}
                </p>
              </div>
            </div>
          </div>
          {quote.operator_notes && (
            <div className="mt-6 rounded-md bg-muted p-4">
              <p className="text-xs font-medium text-muted-foreground">Operator notes</p>
              <p className="mt-1 text-sm text-card-foreground">{quote.operator_notes}</p>
            </div>
          )}
          {(quote.flight_cost != null || quote.fuel_cost != null || quote.airport_fees != null || quote.crew_cost != null) && (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {quote.flight_cost != null && (
                <div>
                  <p className="text-xs text-muted-foreground">Flight cost</p>
                  <p className="text-sm font-medium">{quote.currency} {Number(quote.flight_cost).toLocaleString()}</p>
                </div>
              )}
              {quote.fuel_cost != null && (
                <div>
                  <p className="text-xs text-muted-foreground">Fuel</p>
                  <p className="text-sm font-medium">{quote.currency} {Number(quote.fuel_cost).toLocaleString()}</p>
                </div>
              )}
              {quote.airport_fees != null && (
                <div>
                  <p className="text-xs text-muted-foreground">Airport fees</p>
                  <p className="text-sm font-medium">{quote.currency} {Number(quote.airport_fees).toLocaleString()}</p>
                </div>
              )}
              {quote.crew_cost != null && (
                <div>
                  <p className="text-xs text-muted-foreground">Crew</p>
                  <p className="text-sm font-medium">{quote.currency} {Number(quote.crew_cost).toLocaleString()}</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
