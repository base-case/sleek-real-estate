import Reveal from "./Reveal";

const logos = ["Forbes", "Zillow Partner", "Realtor®", "Bloomberg", "WSJ"];

export default function TrustBar() {
  return (
    <Reveal
      as="section"
      className="mx-auto mt-9 flex w-[min(100%-2rem,80rem)] flex-wrap items-center justify-between gap-4"
    >
      <span className="text-[0.85rem] font-medium text-muted">
        Trusted by buyers &amp; agents nationwide
      </span>
      <div className="flex flex-wrap gap-9">
        {logos.map((l) => (
          <span
            key={l}
            className="font-display text-[1.05rem] font-bold tracking-[-0.01em] text-ink opacity-40"
          >
            {l}
          </span>
        ))}
      </div>
    </Reveal>
  );
}
