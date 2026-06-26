import { ShieldCheck, UserRound, Receipt, Headset } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  {
    icon: ShieldCheck,
    title: "Verified listings",
    text: "Every property is vetted by our team, so what you see is exactly what you get.",
  },
  {
    icon: UserRound,
    title: "Dedicated agents",
    text: "A single point of contact who knows your goals and handles the details for you.",
  },
  {
    icon: Receipt,
    title: "Transparent pricing",
    text: "No hidden fees. Clear paperwork and honest numbers from first viewing to closing.",
  },
  {
    icon: Headset,
    title: "End-to-end support",
    text: "Legal, financing, and move-in help — we stay with you long after the keys change hands.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="mx-auto mt-28 w-[min(100%-2rem,80rem)]">
      <Reveal>
        <h2 className="section-title mb-9 text-[clamp(2.2rem,4.4vw,3.4rem)]">
          Why choose HomeKey
        </h2>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal
            as="div"
            key={title}
            delay={i * 80}
            className="rounded-card bg-white p-8 shadow-[var(--shadow-soft)]"
          >
            <span className="mb-5 grid h-[54px] w-[54px] place-items-center rounded-2xl bg-cream">
              <Icon className="h-6 w-6 text-ink" strokeWidth={1.7} />
            </span>
            <h3 className="mb-2 font-display text-[1.25rem] font-bold">{title}</h3>
            <p className="text-[0.95rem] text-muted">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
