import Image from "next/image";
import ArrowButton from "./ArrowButton";
import Reveal from "./Reveal";

const tiles = [
  {
    title: "Rent an\nApartment",
    description: "Flexible leases and move-in-ready homes for every stage of life.",
    offers: "2,785 offers",
    href: "#properties",
    label: "Explore rentals",
    image:
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Commercial\nReal Estate",
    description: "Prime offices, retail, and investment spaces in thriving districts.",
    offers: "894 offers",
    href: "#services",
    label: "Explore commercial",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto mt-24 w-[min(100%-2rem,80rem)]">
      {/* Heading */}
      <Reveal className="mb-10 grid items-start gap-10 md:grid-cols-2">
        <h2 className="section-title text-[clamp(2.2rem,4.4vw,3.4rem)]">Our services</h2>
        <div className="flex flex-col items-start gap-5">
          <p className="font-display text-[clamp(1.2rem,2vw,1.55rem)] font-semibold leading-[1.25] tracking-[-0.01em]">
            We provide a full range of real estate services to help you find, buy, sell, or rent
            your perfect property.
          </p>
          <p className="max-w-[46ch] text-[0.98rem] text-muted">
            From personalized property search and expert consultations to legal support and
            investment advice — our team ensures a smooth, transparent experience at every step.
          </p>
          <a href="#properties" className="btn btn-dark btn-md">
            View all
          </a>
        </div>
      </Reveal>

      {/* Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        {/* Feature card */}
        <Reveal
          as="article"
          className="relative flex min-h-[380px] flex-col overflow-hidden rounded-card bg-gradient-to-br from-cream to-white p-7 shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1.5 md:col-span-2 lg:col-span-1"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="max-w-[34ch]">
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold">
                Buy an apartment
              </h3>
              <p className="mt-1.5 font-display font-semibold">Find your ideal home with ease.</p>
              <p className="mt-2 text-[0.95rem] text-muted">
                A wide range of properties that match your lifestyle, budget, and needs — with full
                guidance at every step, from viewing to ownership.
              </p>
            </div>
            <span className="pill-badge flex-none">1,315 offers</span>
          </div>

          <div className="mt-auto h-[170px] overflow-hidden rounded-2xl pt-4">
            <Image
              src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80"
              alt="Bright modern apartment living room"
              width={900}
              height={600}
              className="h-full w-full rounded-2xl object-cover"
            />
          </div>
          <div className="absolute bottom-6 right-6">
            <ArrowButton href="#properties" label="Explore apartments" />
          </div>
        </Reveal>

        {/* Image tiles */}
        {tiles.map((tile) => (
          <Reveal
            as="article"
            key={tile.label}
            className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-card p-7 shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1.5"
          >
            <Image
              src={tile.image}
              alt={tile.title.replace("\n", " ")}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* dark gradient for legibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

            {/* top: offers badge */}
            <div className="relative z-10">
              <span className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-4 py-1.5 font-display text-[0.82rem] font-semibold text-white backdrop-blur-md">
                {tile.offers}
              </span>
            </div>

            {/* bottom: title + description */}
            <div className="relative z-10 max-w-[24ch] pr-16">
              <h3 className="whitespace-pre-line font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.05] text-white">
                {tile.title}
              </h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-white/80">{tile.description}</p>
            </div>

            <div className="absolute bottom-6 right-6 z-10">
              <ArrowButton href={tile.href} label={tile.label} variant="light" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
