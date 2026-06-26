"use client";

import Image from "next/image";
import { MapPin, Wallet, Home, LayoutGrid, Search, Star } from "lucide-react";

const fields = [
  { icon: MapPin, label: "Location", options: ["Austin, TX", "Miami, FL", "Denver, CO", "Seattle, WA"] },
  { icon: Wallet, label: "Price", options: ["$200k – $500k", "$500k – $900k", "$900k – $1.5M", "$1.5M +"] },
  { icon: Home, label: "Property type", options: ["Apartment", "House", "Villa", "Commercial"] },
  { icon: LayoutGrid, label: "Bedrooms", options: ["1 – 3", "3 – 5", "5 +"] },
];

export default function Hero() {
  return (
    <section id="home" className="mx-auto mt-5 w-[min(100%-2rem,80rem)]">
      <div className="relative flex min-h-[540px] flex-col overflow-hidden rounded-[34px] shadow-[var(--shadow-deep)] sm:min-h-[640px]">
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
          alt="Modern minimalist home at dusk"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
        />
        {/* Legibility gradients: dark from left + subtle from bottom */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/5" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex flex-1 flex-col justify-between gap-10 p-7 sm:p-11">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[0.82rem] font-medium text-white backdrop-blur-md">
              <Star className="h-3.5 w-3.5 fill-white text-white" strokeWidth={0} />
              Rated 4.9/5 by 1,200+ happy homeowners
            </span>

            <h1 className="section-title mt-5 max-w-[16ch] font-extrabold text-white text-[clamp(2.5rem,6vw,5rem)] [text-wrap:balance] drop-shadow-[0_2px_24px_rgba(0,0,0,0.35)]">
              Find Your Perfect Place to Call Home
            </h1>

            <p className="mt-5 max-w-[48ch] text-[0.98rem] leading-relaxed text-white/85 sm:text-[1.05rem]">
              Browse hand-picked apartments, houses, and commercial spaces — with expert agents
              guiding every step, from first viewing to keys in hand.
            </p>
          </div>

          {/* Search bar */}
          <form
            className="flex flex-wrap items-center gap-2 rounded-[28px] bg-white p-3.5 pl-6 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.5)] md:flex-nowrap md:rounded-full"
            onSubmit={(e) => e.preventDefault()}
          >
            {fields.map(({ icon: Icon, label, options }, i) => (
              <div
                key={label}
                className={`flex min-w-0 flex-1 basis-[45%] items-center gap-3 pr-3.5 md:basis-auto ${
                  i < fields.length - 1 ? "md:border-r md:border-black/10" : ""
                }`}
              >
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-cream">
                  <Icon className="h-[18px] w-[18px] text-ink" strokeWidth={1.7} />
                </span>
                <label className="min-w-0 flex-1">
                  <span className="block text-[0.72rem] font-medium tracking-wide text-muted">
                    {label}
                  </span>
                  <select
                    aria-label={label}
                    className="w-full cursor-pointer truncate bg-transparent font-display text-[0.98rem] font-semibold text-ink outline-none"
                  >
                    {options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
              </div>
            ))}

            <button
              type="submit"
              className="btn btn-dark w-full basis-full px-9 py-3.5 md:w-auto md:basis-auto"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={2.2} />
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
