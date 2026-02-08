import Image from "next/image"
import Link from "next/link"
import { Send, ListChecks, CreditCard, Plane, Shield, Clock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const steps = [
  {
    icon: Send,
    step: "01",
    title: "Submit Your Enquiry",
    details: [
      "Enter your departure and arrival airports or cities",
      "Choose your preferred dates and times",
      "Specify the number of passengers",
      "Add any special requirements (catering, pets, luggage)",
      "Submit in under 60 seconds",
    ],
  },
  {
    icon: ListChecks,
    step: "02",
    title: "Receive & Compare Quotes",
    details: [
      "Your enquiry is sent to relevant licensed operators",
      "Operators submit competitive quotes within hours",
      "Compare pricing, aircraft type, and availability",
      "View operator ratings and safety records",
      "Ask questions directly through the platform",
    ],
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Book & Fly",
    details: [
      "Accept the quote that best suits your needs",
      "Secure payment processing through the platform",
      "Receive your booking confirmation and itinerary",
      "Arrive at the FBO and board your aircraft",
      "Enjoy your private charter experience",
    ],
  },
]

const guarantees = [
  {
    icon: Shield,
    title: "AOC-Verified Operators",
    description: "Every operator is independently verified to hold a valid Air Operator Certificate.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Most enquiries receive their first quote within 2 hours of submission.",
  },
  {
    icon: Plane,
    title: "No Hidden Fees",
    description: "All quotes include airport fees, fuel, crew, and landing charges. No surprises.",
  },
]

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary pt-32 pb-20">
        <Image
          src="https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=1600&q=80"
          alt=""
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            How PrefAero Works
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
            <span className="text-balance">Private Charter in Three Simple Steps</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/70">
            From enquiry to takeoff, PrefAero makes private aviation accessible,
            transparent, and effortless.
          </p>
        </div>
      </section>

      {/* Steps Detail */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-col gap-20">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className={`flex flex-col gap-10 lg:flex-row lg:items-start ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent/30 bg-accent/10">
                      <step.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-accent">
                        Step {step.step}
                      </p>
                      <h2 className="font-serif text-2xl font-bold text-foreground">
                        {step.title}
                      </h2>
                    </div>
                  </div>
                  <ul className="mt-6 flex flex-col gap-3 pl-2">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                        <span className="text-sm leading-relaxed text-muted-foreground">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex h-64 flex-1 items-center justify-center rounded-lg bg-muted">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground/40">
                    <step.icon className="h-16 w-16" />
                    <span className="font-serif text-5xl font-bold">{step.step}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="bg-muted py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-12 text-center font-serif text-3xl font-bold text-foreground">
            Our Guarantees
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {guarantees.map((g) => (
              <Card key={g.title}>
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                  <g.icon className="h-10 w-10 text-accent" />
                  <h3 className="font-serif text-lg font-semibold text-card-foreground">{g.title}</h3>
                  <p className="text-sm text-muted-foreground">{g.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground">
            Ready to Get Started?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/70">
            Submit your first enquiry today and experience the PrefAero difference.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/auth/register">Request a Quote</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
