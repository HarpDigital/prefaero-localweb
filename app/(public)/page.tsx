import { HeroSection } from "@/components/hero-section"
import { TrustSection } from "@/components/trust-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { CtaSection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <HowItWorksSection />
      <CtaSection />
    </>
  )
}
