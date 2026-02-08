import { Send, ListChecks, CreditCard } from "lucide-react"

const steps = [
  {
    icon: Send,
    step: "01",
    title: "Submit Your Enquiry",
    description:
      "Tell us where you want to fly, when, and how many passengers. One simple form is all it takes.",
  },
  {
    icon: ListChecks,
    step: "02",
    title: "Compare Quotes",
    description:
      "Receive multiple quotes from licensed operators within hours. Compare pricing, aircraft, and availability side by side.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Book With Confidence",
    description:
      "Choose the best option and book directly with the operator. Your payment is held securely until your flight is confirmed.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="bg-muted py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Simple Process
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-balance">Three Steps to Your Private Charter</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.step} className="flex flex-col items-center text-center">
              <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-accent/30 bg-card">
                <step.icon className="h-8 w-8 text-accent" />
                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-accent font-sans text-xs font-bold text-accent-foreground">
                  {step.step}
                </span>
              </div>
              <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
