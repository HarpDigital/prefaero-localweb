"use client"

import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"
import { useState, useEffect } from "react"
import { ArrowLeft, MapPin, Calendar, Users, Plane } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getEnquiry } from "@/lib/api/enquiries"
import { getQuotes, getQuoteImageUrl, acceptQuote, type Quote } from "@/lib/api/quotes"
import { isApiError } from "@/lib/api/client"
import type { Enquiry } from "@/lib/api/enquiries"

export default function EnquiryDetailPage() {
  const params = useParams()
  const enquiryId = params?.id ? Number(params.id) : 0

  const [enquiry, setEnquiry] = useState<Enquiry | null>(null)
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [acceptingId, setAcceptingId] = useState<number | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  useEffect(() => {
    if (!enquiryId) {
      setLoading(false)
      return
    }
    getEnquiry(enquiryId)
      .then((res) => {
        if (isApiError(res)) {
          setError(res.message)
          return
        }
        if (res.enquiry) setEnquiry(res.enquiry)
      })
      .catch(() => setError("Failed to load enquiry"))

    getQuotes({ enquiry_id: enquiryId })
      .then((res) => {
        if (!isApiError(res) && res.quotes) setQuotes(res.quotes)
      })
      .finally(() => setLoading(false))
  }, [enquiryId])

  const handleAccept = async (quoteId: number) => {
    setActionError(null)
    setAcceptingId(quoteId)
    const res = await acceptQuote(quoteId)
    setAcceptingId(null)
    if (isApiError(res)) {
      setActionError(res.message)
      return
    }
    setQuotes((prev) =>
      prev.map((q) => (q.id === quoteId ? { ...q, status: "accepted" as const } : q))
    )
  }

  const firstLeg = enquiry?.legs?.[0]
  const from = firstLeg?.from_airport ?? "—"
  const to = firstLeg?.to_airport ?? "—"
  const date = firstLeg?.flight_date ?? "—"
  const time = firstLeg?.preferred_time ?? "—"
  const passengers = enquiry?.passengers ?? firstLeg?.passengers ?? 0

  if (loading) {
    return (
      <div className="flex flex-col gap-8">
        <Link
          href="/dashboard/customer/enquiries"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Enquiries
        </Link>
        <p className="text-muted-foreground">Loading…</p>
      </div>
    )
  }

  if (error || !enquiry) {
    return (
      <div className="flex flex-col gap-8">
        <Link
          href="/dashboard/customer/enquiries"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Enquiries
        </Link>
        <p className="text-destructive">{error || "Enquiry not found."}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <Link
        href="/dashboard/customer/enquiries"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Enquiries
      </Link>

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-serif text-2xl font-bold text-foreground">
              {from} → {to}
            </h1>
            <Badge>{enquiry.status === "quotes_received" ? "Quotes Received" : enquiry.status}</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Enquiry #{enquiry.id}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Flight Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">From</p>
                <p className="text-sm font-medium text-card-foreground">{from}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">To</p>
                <p className="text-sm font-medium text-card-foreground">{to}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Date</p>
                <p className="text-sm font-medium text-card-foreground">{date}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Passengers</p>
                <p className="text-sm font-medium text-card-foreground">{passengers}</p>
              </div>
            </div>
          </div>
          {enquiry.notes && (
            <div className="mt-6 rounded-md bg-muted p-4">
              <p className="text-xs font-medium text-muted-foreground">Notes</p>
              <p className="mt-1 text-sm text-card-foreground">{enquiry.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-4 font-serif text-xl font-bold text-foreground">
          Quotes ({quotes.length})
        </h2>
        {actionError && (
          <p className="mb-2 text-sm text-destructive">{actionError}</p>
        )}
        <div className="flex flex-col gap-4">
          {quotes.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                No quotes yet. Operators will submit quotes for this enquiry.
              </CardContent>
            </Card>
          ) : (
            quotes.map((quote) => (
              <Card key={quote.id} className="transition-shadow hover:shadow-md">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-accent/10">
                        {quote.primary_image_id ? (
                          <Image
                            src={getQuoteImageUrl(quote.primary_image_id)}
                            alt=""
                            fill
                            className="object-cover"
                            unoptimized
                            sizes="96px"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <Plane className="h-8 w-8 text-accent" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-card-foreground">
                          {quote.operator_name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {quote.aircraft_type} &middot; {quote.category ?? ""}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            {quote.estimated_flight_time ?? "—"}
                          </span>
                          <span className="text-xs text-muted-foreground">&middot;</span>
                          <span className="text-xs text-muted-foreground">
                            {quote.seats ?? "—"} seats
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Price</p>
                        <p className="text-lg font-bold text-card-foreground">
                          {quote.currency} {Number(quote.total_price).toLocaleString()}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                      >
                        <Link href={`/dashboard/customer/quotes/${quote.id}`}>
                          More details
                        </Link>
                      </Button>
                      {quote.status === "submitted" && (
                        <Button
                          size="sm"
                          className="bg-accent text-accent-foreground hover:bg-accent/90"
                          onClick={() => handleAccept(quote.id)}
                          disabled={acceptingId !== null}
                        >
                          {acceptingId === quote.id ? "Accepting…" : "Accept Quote"}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
