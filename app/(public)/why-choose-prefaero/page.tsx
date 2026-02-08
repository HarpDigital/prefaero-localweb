import Image from "next/image"
import Link from "next/link"
import { Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const comparisonData = [
  { feature: "Multiple competitive quotes", prefaero: true, brokers: false, direct: false },
  { feature: "Direct operator pricing", prefaero: true, brokers: false, direct: true },
  { feature: "No broker markup", prefaero: true, brokers: false, direct: true },
  { feature: "AOC-verified operators", prefaero: true, brokers: "sometimes", direct: "varies" },
  { feature: "Side-by-side comparison", prefaero: true, brokers: false, direct: false },
  { feature: "Transparent pricing", prefaero: true, brokers: false, direct: true },
  { feature: "Wide operator network", prefaero: true, brokers: true, direct: false },
  { feature: "Secure platform payments", prefaero: true, brokers: false, direct: false },
  { feature: "Real-time quote tracking", prefaero: true, brokers: false, direct: false },
]

const differentiators = [
  {
    title: "A Platform, Not a Broker",
    description:
      "Traditional brokers add margins and operate as middlemen. PrefAero connects you directly with operators, so the price you see is the price they set. No hidden fees, no markups.",
  },
  {
    title: "Competition Drives Value",
    description:
      "When multiple operators compete for your business, you benefit. Our marketplace model ensures you always receive the most competitive pricing available.",
  },
  {
    title: "Complete Transparency",
    description:
      "Every quote breaks down costs clearly. You know exactly what you are paying for - aircraft type, flight time, fuel, crew, airport fees, and any extras.",
  },
  {
    title: "Quality Assured",
    description:
      "We vet every operator before they can quote on our platform. Valid AOC, insurance verification, safety record checks, and ongoing compliance monitoring.",
  },
]

export default function WhyDifferentPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary pt-32 pb-20">
        <Image 
          src="https://images.unsplash.com/photo-1583792151781-0d6e34287946?w=1600&q=80" 
          alt="" 
          fill 
          className="object-cover opacity-20" 
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Why Choose PrefAero?
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
            <span className="text-balance">The Smarter Way to Charter</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/70">
            We are not a broker. We are a technology platform that puts you in control of
            your private aviation experience.
          </p>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {differentiators.map((d) => (
              <Card key={d.title}>
                <CardContent className="p-8">
                  <h3 className="font-serif text-xl font-semibold text-card-foreground">
                    {d.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {d.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-muted py-24">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-12 text-center font-serif text-3xl font-bold text-foreground">
            PrefAero vs Traditional Options
          </h2>
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary hover:bg-primary">
                  <TableHead className="text-primary-foreground">Feature</TableHead>
                  <TableHead className="text-center font-bold text-primary-foreground">PrefAero</TableHead>
                  <TableHead className="text-center text-primary-foreground">Brokers</TableHead>
                  <TableHead className="text-center text-primary-foreground">Direct</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonData.map((row) => (
                  <TableRow key={row.feature}>
                    <TableCell className="font-medium">{row.feature}</TableCell>
                    <TableCell className="text-center">
                      {row.prefaero === true ? (
                        <Check className="mx-auto h-5 w-5 text-accent" />
                      ) : (
                        <X className="mx-auto h-5 w-5 text-destructive" />
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {row.brokers === true ? (
                        <Check className="mx-auto h-5 w-5 text-accent" />
                      ) : row.brokers === false ? (
                        <X className="mx-auto h-5 w-5 text-destructive" />
                      ) : (
                        <span className="text-xs text-muted-foreground">{String(row.brokers)}</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {row.direct === true ? (
                        <Check className="mx-auto h-5 w-5 text-accent" />
                      ) : row.direct === false ? (
                        <X className="mx-auto h-5 w-5 text-destructive" />
                      ) : (
                        <span className="text-xs text-muted-foreground">{String(row.direct)}</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground">
            Experience the Difference
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/70">
            Join PrefAero today and discover a better way to charter private jets.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/auth/register">Get Started</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
