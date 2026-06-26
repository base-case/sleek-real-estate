import { KeyRound } from "lucide-react";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-ink">
        <KeyRound className="h-[18px] w-[18px] text-white" strokeWidth={2.2} />
      </span>
      <span
        className={`font-display text-[1.12rem] font-bold tracking-[-0.01em] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        HomeKey Realty
      </span>
    </a>
  );
}
