import Image from "next/image";
import { Star } from "lucide-react";
import Reveal from "./Reveal";

const quotes = [
  {
    text: "HomeKey found us a place that ticked every box within three weeks. The whole process felt effortless and genuinely honest.",
    name: "Sarah Mitchell",
    role: "First-time buyer, Austin",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  },
  {
    text: "As an investor I value clarity, and these agents delivered numbers I could trust. I've since closed two commercial deals with them.",
    name: "David Okafor",
    role: "Property investor, Miami",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  },
  {
    text: "Selling our family home was emotional, but the team handled it with such care. We got above asking and a smooth closing.",
    name: "Emily Carter",
    role: "Seller, Denver",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="mx-auto mt-28 w-[min(100%-2rem,80rem)]">
      <Reveal>
        <h2 className="section-title mb-9 text-[clamp(2.2rem,4.4vw,3.4rem)]">
          What our clients say
        </h2>
      </Reveal>
      <div className="grid gap-5 lg:grid-cols-3">
        {quotes.map((q, i) => (
          <Reveal
            as="figure"
            key={q.name}
            delay={i * 90}
            className="flex flex-col gap-6 rounded-card bg-white p-8 shadow-[var(--shadow-soft)]"
          >
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-4 w-4 text-ink" fill="#000001" strokeWidth={0} />
              ))}
            </div>
            <p className="font-display text-[1.08rem] font-medium leading-[1.45]">
              &ldquo;{q.text}&rdquo;
            </p>
            <figcaption className="mt-auto flex items-center gap-3.5">
              <Image
                src={q.avatar}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
              <span className="flex flex-col text-[0.85rem] text-muted">
                <strong className="font-display text-[0.95rem] font-semibold text-ink">
                  {q.name}
                </strong>
                {q.role}
              </span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
