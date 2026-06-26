import Image from "next/image";
import { Check, Star } from "lucide-react";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

const highlights = [
  "Local market expertise across 190+ cities",
  "Honest, transparent advice — no hidden fees",
  "A curated portfolio of fully-vetted homes",
];

const stats = [
  { value: 511, label: "Homes sold" },
  { value: 1.2, decimals: 1, prefix: "+", suffix: "k", label: "Happy clients" },
  { value: 192, label: "Cities covered" },
  { value: 15, suffix: "+", label: "Years of trust" },
];

const avatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80",
];

export default function About() {
  return (
    <section id="about" className="mx-auto mt-28 w-[min(100%-2rem,80rem)]">
      <Reveal className="rounded-[34px] bg-sage p-8 sm:p-12">
        {/* Top: text + image */}
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Text */}
          <div className="flex max-w-[46ch] flex-col items-start gap-5">
            <span className="inline-flex items-center gap-2 font-display text-[0.82rem] font-semibold uppercase tracking-[0.16em] text-[rgba(20,28,18,0.7)]">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              About us
            </span>

            <h2 className="section-title text-[clamp(2rem,4vw,3.2rem)] text-white">
              A calmer, more confident way to find your home
            </h2>

            <p className="text-[0.98rem] leading-relaxed text-[rgba(20,28,18,0.7)]">
              For over a decade, HomeKey Realty has paired local expertise with honest advice and a
              curated portfolio — so whether you&apos;re buying your first apartment or investing in
              commercial space, you always know your next step.
            </p>

            <ul className="flex flex-col gap-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-[0.97rem] font-medium text-ink">
                  <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-white">
                    <Check className="h-3.5 w-3.5 text-ink" strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-2 flex flex-wrap items-center gap-5">
              <a href="#contact" className="btn btn-dark btn-md">
                Get in touch
              </a>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {avatars.map((src) => (
                    <Image
                      key={src}
                      src={src}
                      alt=""
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border-2 border-sage object-cover"
                    />
                  ))}
                  <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-sage bg-ink text-[0.7rem] font-semibold text-white">
                    +1k
                  </span>
                </div>
                <span className="max-w-[12ch] text-[0.82rem] font-medium leading-tight text-[rgba(20,28,18,0.72)]">
                  Loved by 1,200+ happy clients
                </span>
              </div>
            </div>
          </div>

          {/* Image + floating rating card */}
          <div className="relative">
            <div className="relative h-[320px] overflow-hidden rounded-card sm:h-[440px]">
              <Image
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=80"
                alt="A bright, modern HomeKey Realty home"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-[var(--shadow-soft)] backdrop-blur">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink font-display text-lg font-bold text-white">
                4.9
              </span>
              <div className="leading-tight">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-ink" fill="#000001" strokeWidth={0} />
                  ))}
                </div>
                <span className="mt-1 block text-[0.78rem] text-muted">Average client rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats band with animated count-up */}
        <div className="mt-12 grid grid-cols-2 gap-y-8 border-t border-white/30 pt-9 sm:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-1 sm:px-5 ${i > 0 ? "sm:border-l sm:border-white/30" : ""}`}
            >
              <CountUp
                value={s.value}
                decimals={s.decimals ?? 0}
                prefix={s.prefix ?? ""}
                suffix={s.suffix ?? ""}
                className="font-display text-[clamp(2.2rem,4vw,3rem)] font-extrabold leading-none tracking-[-0.03em] text-white"
              />
              <span className="mt-2 block text-[0.85rem] font-medium text-[rgba(20,28,18,0.72)]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
