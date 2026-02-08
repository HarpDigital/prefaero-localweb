import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24">
      <Image
        src="/images/jet-interior.jpg"
        alt="Luxurious private jet interior"
        fill
        className="object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-primary/60" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Ready to Fly?
        </p>
        <h2 className="mt-4 font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
          <span className="text-balance">
            Your Next Private Charter Starts Here
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/70">
          Join thousands of discerning travellers who trust PrefAero for transparent,
          competitive charter quotes.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Link href="/auth/register">Request a Quote</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
          >
            <Link href="/how-prefaero-works">How PrefAero Works</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
