"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Plane, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getQuotes, getQuoteImageUrl, type Quote } from "@/lib/api/quotes"
import { isApiError } from "@/lib/api/client"

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  submitted: { label: "Awaiting Decision", variant: "secondary" },
  accepted: { label: "Accepted", variant: "default" },
  declined: { label: "Declined", variant: "destructive" },
  expired: { label: "Expired", variant: "outline" },
}

export default function CustomerQuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getQuotes()
      .then((res) => {
        if (isApiError(res)) {
          setError(res.message)
          return
        }
        if (res.quotes) setQuotes(res.quotes)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">My Quotes</h1>
          <p className="text-sm text-muted-foreground">Loading…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">My Quotes</h1>
          <p className="text-sm text-destructive">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">My Quotes</h1>
        <p className="text-sm text-muted-foreground">
          All quotes received across your enquiries.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {quotes.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              You have no quotes yet. Submit an enquiry to receive quotes from operators.
            </CardContent>
          </Card>
        ) : (
          quotes.map((quote) => (
            <Card key={quote.id} className="transition-shadow hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
                      <p className="font-semibold text-card-foreground">{quote.operator_name}</p>
                      <p className="text-sm text-muted-foreground">
                        {quote.aircraft_type} &middot; Enquiry #{quote.enquiry_id}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {quote.estimated_flight_time || "—"}
                        </span>
                        <span className="text-xs text-muted-foreground">&middot;</span>
                        <span className="text-xs text-muted-foreground">
                          Valid until {quote.valid_until ? new Date(quote.valid_until).toLocaleDateString() : "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-lg font-bold text-card-foreground">
                        {quote.currency} {Number(quote.total_price).toLocaleString()}
                      </p>
                    </div>
                    <Badge variant={statusConfig[quote.status]?.variant || "secondary"}>
                      {statusConfig[quote.status]?.label || quote.status}
                    </Badge>
                    <Button
                      size="sm"
                      className="bg-accent text-accent-foreground hover:bg-accent/90"
                      asChild
                    >
                      <Link href={`/dashboard/customer/quotes/${quote.id}`}>
                        More details
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
