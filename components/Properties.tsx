"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, BedDouble, Bath, Maximize, Heart } from "lucide-react";
import ArrowButton from "./ArrowButton";
import Reveal from "./Reveal";
import { properties, propertyFilters, type PropertyType } from "@/lib/properties";

export default function Properties() {
  const [filter, setFilter] = useState<PropertyType | "all">("all");
  const [saved, setSaved] = useState<Set<number>>(new Set());

  const list =
    filter === "all" ? properties : properties.filter((p) => p.type === filter);

  const toggleSave = (id: number) =>
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  return (
    <section id="properties" className="mx-auto mt-24 w-[min(100%-2rem,80rem)]">
      <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h2 className="section-title text-[clamp(2.2rem,4.4vw,3.4rem)]">Top offers</h2>
          <p className="mt-1 text-muted">Hand-picked listings our agents love this week.</p>
        </div>
        <a href="#contact" className="btn btn-ghost btn-md">
          View all properties
        </a>
      </Reveal>

      {/* Filters */}
      <div className="mb-7 flex flex-wrap gap-2.5">
        {propertyFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-full border px-5 py-2 font-display text-[0.9rem] font-semibold transition ${
              filter === f.value
                ? "border-ink bg-ink text-white"
                : "border-black/10 bg-white text-ink hover:border-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p, i) => (
          <Reveal
            as="article"
            key={p.id}
            delay={(i % 4) * 70}
            className="group flex flex-col overflow-hidden rounded-card bg-white shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1.5"
          >
            <div className="relative h-[200px] overflow-hidden">
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-3 py-1 font-display text-[0.78rem] font-semibold backdrop-blur">
                {p.tag}
              </span>
              <button
                onClick={() => toggleSave(p.id)}
                aria-label={saved.has(p.id) ? "Remove from saved" : "Save property"}
                aria-pressed={saved.has(p.id)}
                className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 transition hover:bg-white"
              >
                <Heart
                  className="h-[18px] w-[18px] text-ink"
                  strokeWidth={1.8}
                  fill={saved.has(p.id) ? "#000001" : "none"}
                />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-3.5 p-5">
              <h3 className="font-display text-[1.02rem] font-semibold leading-snug">{p.title}</h3>
              <div className="-mt-2 flex items-center gap-1.5 text-[0.85rem] text-muted">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                {p.location}
              </div>

              <div className="flex flex-wrap gap-2 text-[0.78rem]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-cream px-2.5 py-1">
                  <Maximize className="h-3.5 w-3.5" strokeWidth={1.6} /> {p.size}
                </span>
                {p.beds > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-cream px-2.5 py-1">
                    <BedDouble className="h-3.5 w-3.5" strokeWidth={1.6} /> {p.beds} bed
                    {p.beds > 1 ? "s" : ""}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-cream px-2.5 py-1">
                  <Bath className="h-3.5 w-3.5" strokeWidth={1.6} /> {p.baths} bath
                  {p.baths > 1 ? "s" : ""}
                </span>
              </div>

              <div className="mt-auto flex items-center justify-between pt-1">
                <span className="font-display text-[1.55rem] font-bold tracking-[-0.02em]">
                  {p.price}
                </span>
                <ArrowButton href="#contact" label={`Enquire about ${p.title}`} size={46} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
