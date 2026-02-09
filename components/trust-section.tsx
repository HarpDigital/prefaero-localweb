import { Shield, Clock, BarChart3, Lock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Shield,
    title: "Verified Operators Only",
    description:
      "Every operator on PrefAero holds a valid AOC and is independently verified before joining our platform.",
  },
  {
    icon: Clock,
    title: "Fast Quote Turnaround",
    description:
      "Receive competitive quotes within hours, not days. Our network of operators respond quickly to your enquiries.",
  },
  {
    icon: BarChart3,
    title: "Compare Transparently",
    description:
      "See pricing, aircraft details, and operator ratings side by side. Make informed decisions with complete clarity.",
  },
  {
    icon: Lock,
    title: "Secure & Confidential",
    description:
      "Your travel details are encrypted and shared only with operators quoting on your specific enquiry.",
  },
]

export function TrustSection() {
  return (
    <section className="bg-background pt-16 pb-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Why Choose PrefAero
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-balance">Private Aviation Without the Opacity</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We built PrefAero to bring transparency, competition, and trust to the
            private jet charter market.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="transition-shadow hover:shadow-lg">
              <CardContent className="flex flex-col items-start gap-4 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-accent/10">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
