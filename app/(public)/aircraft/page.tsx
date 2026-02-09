import Image from "next/image"
import Link from "next/link"
import { Users, Gauge, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

/* ------------------------------------------------------------------ */
/*  DATA – aligned with prefaero.com aircraft pages                   */
/*  Images: Wikimedia Commons (CC-BY-SA) – all verified to exist      */
/*  Using Special:Redirect/file/ for guaranteed stable URLs           */
/* ------------------------------------------------------------------ */

function wmUrl(filename: string, width = 900) {
  return `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(filename)}?width=${width}`
}

const jetCategories = [
  {
    category: "Very Light Jets (VLJs)",
    image: wmUrl("Cessna_Citation_Mustang_N1693L.jpg"),
    imageAlt: "Cessna Citation Mustang very light jet on the ground",
    pax: "4 - 5",
    range: "1,000 - 1,200 nm",
    description:
      "Compact, efficient aircraft ideal for short-range trips, quick airport access, and low operating costs. Perfect for solo travellers or small teams who need speed, flexibility, and the ability to use smaller airports close to their destinations.",
    examples: [
      "Cirrus Vision SF50",
      "HondaJet HA-420",
      "Embraer Phenom 100EV",
      "Cessna Citation Mustang",
    ],
  },
  {
    category: "Light Jets",
    image: wmUrl("Netjets_Embraer_Phenom_300_N302QS_IAD_VA1.jpg"),
    imageAlt: "Embraer Phenom 300 light jet on final approach",
    pax: "6 - 8",
    range: "1,500 - 2,100 nm",
    description:
      "A balance between affordability and performance. With greater range and cabin comfort than VLJs, they are well-suited for regional business travel, allowing small groups to fly efficiently across multiple cities without the cost of larger jets.",
    examples: [
      "Embraer Phenom 300E",
      "Cessna Citation CJ4",
      "Bombardier Learjet 75",
      "Beechcraft Premier 1A",
    ],
  },
  {
    category: "Midsize / Super-Midsize Jets",
    image: wmUrl("CS-CHE Bombardier Challenger 350 Netjets Europe (28570675881).jpg"),
    imageAlt: "Bombardier Challenger 350 super midsize jet parked on tarmac",
    pax: "8 - 10",
    range: "2,500 - 4,000 nm",
    description:
      "Transcontinental range, larger cabins, and more amenities than light jets. They allow families and executives to travel coast-to-coast or between major cities comfortably, with the ability to carry more passengers and luggage for longer trips.",
    examples: [
      "Cessna Citation Latitude",
      "Bombardier Challenger 3500",
      "Embraer Praetor 600",
      "Gulfstream G280",
      "Dassault Falcon 2000S",
    ],
  },
  {
    category: "Large Jets",
    image: wmUrl("Gulfstream GVI-G700 G700 (N706GD, cn 87006) (10-20-2022).jpg"),
    imageAlt: "Gulfstream G700 large business jet on airport apron",
    pax: "10 - 16",
    range: "5,000 - 7,500 nm",
    description:
      "Intercontinental travel combining spacious, luxurious cabins with nonstop range to global destinations. They provide maximum comfort, advanced technology, and the ability to carry more passengers and cargo over long distances.",
    examples: [
      "Dassault Falcon 8X",
      "Gulfstream G700",
      "Bombardier Global 7500",
      "Dassault Falcon 10X",
      "Embraer Lineage 1000",
    ],
  },
  {
    category: "VIP Airliners (Bizliners)",
    image: wmUrl("B-737-700 BBJ (Boeing) (5414673353).jpg"),
    imageAlt: "Boeing Business Jet 737 VIP airliner on runway",
    pax: "19 - 50+",
    range: "5,000 - 9,000 nm",
    description:
      "The ultimate in space, customisation, and long-range capability, often including bedrooms, lounges, and conference areas. Ideal for heads of state, multinational executives, and ultra-high-net-worth individuals requiring luxury and global reach.",
    examples: [
      "Boeing BBJ 737",
      "Airbus ACJ A318",
      "Airbus ACJ A320",
      "Boeing BBJ 787",
      "Airbus ACJ A350",
    ],
  },
]

const turbopropCategories = [
  {
    category: "Single-Engine Turboprops",
    image: wmUrl("ZS-TWF.jpg"),
    imageAlt: "Pilatus PC-12 single engine turboprop at Kruger Airport",
    pax: "4 - 9",
    range: "1,000 - 1,800 nm",
    description:
      "An efficient and cost-effective charter solution, offering strong performance with lower operating costs. They deliver impressive range and speed for short to medium-distance flights while accessing smaller airports closer to the final destination.",
    examples: [
      "Pilatus PC-12",
      "Daher TBM 940",
      "Cessna Caravan",
      "Piper M600",
      "Epic E1000",
    ],
  },
  {
    category: "Twin-Engine Turboprops",
    image: wmUrl("Beechcraft Super King Air B350 (31378959748).jpg"),
    imageAlt: "Beechcraft King Air B350 twin engine turboprop at airshow",
    pax: "6 - 12",
    range: "1,200 - 2,000 nm",
    description:
      "Enhanced reliability and performance with the added security of two engines. They combine greater range and speed, allowing access to both regional airports and remote locations with a smooth, efficient, and flexible travel experience.",
    examples: [
      "Beechcraft King Air 350i",
      "Piaggio P180 Avanti",
      "Cessna Conquest",
      "Embraer 120",
      "Piper PA42 Cheyenne",
    ],
  },
]

const helicopterCategories = [
  {
    category: "Single-Engine Helicopters",
    image: wmUrl("Eurocopter AS350 Ecureuil SE-HJL 04.jpg"),
    imageAlt: "Eurocopter AS350 Ecureuil single engine helicopter in flight",
    pax: "2 - 6",
    range: "250 - 400 nm",
    description:
      "A cost-effective and reliable choice for passenger charter. With lower operating costs and simpler maintenance, they offer a great balance of performance and efficiency. Ideal for short regional flights, sightseeing, and private transfers during daylight hours.",
    examples: [
      "Airbus H125/AS350",
      "Airbus H130/EC130",
      "Bell 407",
      "Bell 505",
      "Robinson R66",
    ],
  },
  {
    category: "Twin-Engine Helicopters",
    image: wmUrl("AW139 - Moroccan Royal Air Force.jpg"),
    imageAlt: "Leonardo AW139 twin engine helicopter in flight",
    pax: "6 - 15",
    range: "350 - 575 nm",
    description:
      "With the added performance of two engines, these are preferred for longer flights and landings at locations where space is more limited. Known for larger cabins, greater payload capacity, and the capability to fly in most weather conditions and at night.",
    examples: [
      "Leonardo AW139",
      "Leonardo AW109",
      "Leonardo AW169",
      "Airbus H145/EC145",
      "Sikorsky S-76",
      "Bell 429",
    ],
  },
]

/* ------------------------------------------------------------------ */
/*  HELPER COMPONENT                                                   */
/* ------------------------------------------------------------------ */

function SpecBadge({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Users
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-4 w-4 text-accent" />
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function AircraftPage() {
  return (
    <main>
      {/* -- Hero ------------------------------------------------- */}
      <section className="relative flex min-h-[50vh] items-center justify-center bg-primary pt-20">
        <Image
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80"
          alt=""
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 py-24 text-center">
          <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl text-balance">
            Aircraft Choices
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            From very light jets to VIP airliners, turboprops to helicopters
            -- explore the full range of charter aircraft available through
            PrefAero.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#jets">
              <Badge variant="secondary" className="cursor-pointer px-4 py-2 text-sm">
                Private Jets
              </Badge>
            </a>
            <a href="#turboprops">
              <Badge variant="secondary" className="cursor-pointer px-4 py-2 text-sm">
                Turboprops
              </Badge>
            </a>
            <a href="#helicopters">
              <Badge variant="secondary" className="cursor-pointer px-4 py-2 text-sm">
                Helicopters
              </Badge>
            </a>
          </div>
        </div>
      </section>

      {/* -- Private Jets (white bg) ------------------------------ */}
      <section id="jets" className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <Badge className="bg-accent/10 text-accent hover:bg-accent/10">Private Jets</Badge>
            <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
              Travel in the ultimate style
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Private jet travel offers unparalleled convenience, privacy, and
              flexibility. Avoiding crowded terminals, travellers enjoy faster
              boarding, customised schedules, and direct routes. Ideal for
              business or leisure, private jets save valuable time and deliver
              a premium, stress-free experience.
            </p>
          </div>

          <div className="mt-16 flex flex-col gap-12">
            {jetCategories.map((jet, i) => (
              <Card key={jet.category} className="overflow-hidden">
                <div
                  className={`flex flex-col ${
                    i % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full lg:aspect-auto lg:w-1/2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={jet.image || "/placeholder.svg"}
                      alt={jet.imageAlt}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                    <Badge className="absolute left-4 top-4 z-10 bg-primary text-primary-foreground">
                      {jet.category}
                    </Badge>
                  </div>
                  <CardContent className="flex flex-1 flex-col justify-center gap-5 p-8 lg:p-10">
                    <h3 className="font-serif text-2xl font-bold text-card-foreground">
                      {jet.category}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {jet.description}
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <SpecBadge icon={Users} label="Passengers" value={jet.pax} />
                      <SpecBadge icon={Gauge} label="Range" value={jet.range} />
                    </div>
                    <Separator />
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Popular Aircraft
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {jet.examples.map((name) => (
                          <Badge key={name} variant="outline" className="text-xs">
                            {name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* -- Turboprops (dark bg) --------------------------------- */}
      <section id="turboprops" className="bg-primary py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <Badge className="bg-accent/20 text-accent hover:bg-accent/20">Turboprops</Badge>
            <h2 className="mt-4 font-serif text-3xl font-bold text-primary-foreground md:text-4xl text-balance">
              A cost-effective alternative
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/70">
              Turboprop aircraft are a great alternative for charter due to
              their cost-effectiveness, efficiency and ability to operate in a
              wide range of environments. Ideal for short to medium-range
              flights, they can access smaller airports and remote locations
              that might be out of reach for some jets.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {turbopropCategories.map((tp) => (
              <Card key={tp.category} className="overflow-hidden">
                <div className="relative aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tp.image || "/placeholder.svg"}
                    alt={tp.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <Badge className="absolute left-4 top-4 z-10 bg-primary text-primary-foreground">
                    {tp.category}
                  </Badge>
                </div>
                <CardContent className="flex flex-col gap-4 p-8">
                  <h3 className="font-serif text-xl font-bold text-card-foreground">
                    {tp.category}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {tp.description}
                  </p>
                  <div className="flex flex-wrap gap-6">
                    <SpecBadge icon={Users} label="Passengers" value={tp.pax} />
                    <SpecBadge icon={Gauge} label="Range" value={tp.range} />
                  </div>
                  <Separator />
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Popular Aircraft
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tp.examples.map((name) => (
                        <Badge key={name} variant="outline" className="text-xs">
                          {name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* -- Helicopters (muted bg) ------------------------------- */}
      <section id="helicopters" className="bg-muted py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <Badge className="bg-accent/10 text-accent hover:bg-accent/10">Helicopters</Badge>
            <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
              Speed, style and flexibility
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Helicopter travel provides exceptional flexibility, efficiency,
              and accessibility. By bypassing road congestion and avoiding busy
              airports, passengers benefit from rapid point-to-point transport
              with the ability to land significantly closer to their final
              destination.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {helicopterCategories.map((heli) => (
              <Card key={heli.category} className="overflow-hidden">
                <div className="relative aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heli.image || "/placeholder.svg"}
                    alt={heli.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <Badge className="absolute left-4 top-4 z-10 bg-primary text-primary-foreground">
                    {heli.category}
                  </Badge>
                </div>
                <CardContent className="flex flex-col gap-4 p-8">
                  <h3 className="font-serif text-xl font-bold text-card-foreground">
                    {heli.category}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {heli.description}
                  </p>
                  <div className="flex flex-wrap gap-6">
                    <SpecBadge icon={Users} label="Passengers" value={heli.pax} />
                    <SpecBadge icon={Gauge} label="Range" value={heli.range} />
                  </div>
                  <Separator />
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Popular Aircraft
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {heli.examples.map((name) => (
                        <Badge key={name} variant="outline" className="text-xs">
                          {name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* -- CTA -------------------------------------------------- */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
            Not sure which aircraft you need?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Tell us your route and passenger numbers and our network of
            licensed operators will recommend the best aircraft and provide
            competitive quotes -- all with no obligation.
          </p>
          <div className="mt-8">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/#quote-form">
                Request a Quote <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
