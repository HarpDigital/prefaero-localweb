import Link from "next/link"
import { Separator } from "@/components/ui/separator"

const footerLinks = {
  Company: [
    { name: "How PrefAero Works", href: "/how-prefaero-works" },
    { name: "Why Choose PrefAero?", href: "/why-choose-prefaero" },
    { name: "Aircraft Choices", href: "/aircraft" },
  ],
  Legal: [
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
  For_Operators: [
    { name: "Join as Operator", href: "/auth/register?role=operator" },
    { name: "Operator Login", href: "/auth/login?role=operator" },
  ],
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
              PrefAero
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
              Connecting discerning travellers with licensed private jet operators for
              transparent, competitive charter quotes.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/40">
                {title.replace("_", " ")}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="mt-16 bg-primary-foreground/10" />
        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-primary-foreground/40">
            {new Date().getFullYear()} PrefAero. All rights reserved. PrefAero is a
            quotation platform and does not operate aircraft.
          </p>
          <p className="text-xs text-primary-foreground/40">
            All operators are independently licensed and regulated.
          </p>
        </div>
      </div>
    </footer>
  )
}
