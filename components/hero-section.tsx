import Image from "next/image"
import { EnquiryForm } from "@/components/enquiry-form"

export function HeroSection() {
  return (
    <>
      {/* Hero Image & Copy Section */}
      <section className="relative min-h-[50vh] overflow-hidden bg-primary">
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

        <div className="relative mx-auto flex max-w-4xl flex-col items-center justify-center px-6 pb-16 pt-32 text-center lg:pt-40">
          {/* Centered Copy */}
          <div className="flex max-w-3xl flex-col gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Private Aviation, Simplified
            </p>
            <h1 className="font-serif text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">
                Compare Private Jet Charter Quotes in Minutes
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-primary-foreground/70">
              Submit one enquiry, receive multiple competitive quotes from licensed UK
              operators. No middlemen, no markups, just direct access to the best charter
              options available.
            </p>
          </div>
        </div>
      </section>

      {/* Quote Form Section - Below Hero */}
      <section id="quote-form" className="relative w-full pt-8 pb-0">
        <div className="mx-auto max-w-7xl px-6">
          <EnquiryForm variant="hero" />
        </div>
      </section>
    </>
  )
}
