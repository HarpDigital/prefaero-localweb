import Image from "next/image"
import { EnquiryForm } from "@/components/enquiry-form"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-primary">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1600&q=80"
        alt="Private jet flying above the clouds at sunset"
        fill
        className="object-cover opacity-20"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/50 to-transparent" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 pb-20 pt-32 lg:flex-row lg:items-center lg:pt-40">
        {/* Left: Copy */}
        <div className="flex max-w-xl flex-1 flex-col gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Private Aviation, Simplified
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
            <span className="text-balance">
              Compare Private Jet Charter Quotes in Minutes
            </span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-primary-foreground/70">
            Submit one enquiry, receive multiple competitive quotes from licensed UK
            operators. No middlemen, no markups, just direct access to the best charter
            options available.
          </p>
          <div className="flex flex-wrap gap-6 pt-2">
            {[
              { label: "Licensed Operators", value: "50+" },
              { label: "Quotes Delivered", value: "10K+" },
              { label: "Avg Response Time", value: "2hrs" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-2xl font-bold text-accent">{stat.value}</p>
                <p className="text-xs text-primary-foreground/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Enquiry Form */}
        <div className="w-full max-w-md flex-shrink-0 lg:w-[420px]">
          <EnquiryForm variant="hero" />
        </div>
      </div>
    </section>
  )
}
