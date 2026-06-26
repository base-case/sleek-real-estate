import { ArrowUpRight } from "lucide-react";

interface ArrowButtonProps {
  href?: string;
  label: string;
  size?: number;
  variant?: "dark" | "light";
}

export default function ArrowButton({
  href = "#contact",
  label,
  size = 54,
  variant = "dark",
}: ArrowButtonProps) {
  const styles =
    variant === "light"
      ? "bg-white text-ink hover:bg-sage-light"
      : "bg-ink text-white hover:bg-sage-dark";

  return (
    <a
      href={href}
      aria-label={label}
      style={{ width: size, height: size }}
      className={`group grid flex-none place-items-center rounded-full transition-all duration-300 hover:rotate-45 ${styles}`}
    >
      <ArrowUpRight
        style={{ width: size * 0.37, height: size * 0.37 }}
        strokeWidth={2.2}
      />
    </a>
  );
}
