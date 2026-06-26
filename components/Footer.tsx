import { Phone, Mail, Instagram, Linkedin, Facebook, Youtube } from "lucide-react";
import Logo from "./Logo";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Apartments", href: "#properties" },
      { label: "Houses", href: "#properties" },
      { label: "Commercial", href: "#services" },
      { label: "New listings", href: "#properties" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#about" },
      { label: "Our services", href: "#services" },
      { label: "Careers", href: "#contact" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Facebook, label: "Facebook" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="mx-auto mt-24 w-[min(100%-2rem,80rem)] pb-10">
      {/* Top */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-8">
        <Logo />
        <p className="font-display font-medium text-muted">
          Find your perfect place to call home.
        </p>
      </div>

      {/* Columns */}
      <div className="grid grid-cols-2 gap-8 py-11 md:grid-cols-4">
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="mb-4 text-[0.95rem] font-semibold">{col.title}</h4>
            {col.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="mb-2.5 block text-[0.92rem] text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>
        ))}

        <div>
          <h4 className="mb-4 text-[0.95rem] font-semibold">Contact</h4>
          <a
            href="tel:+15125550199"
            className="mb-2.5 flex items-center gap-2 text-[0.92rem] text-muted transition-colors hover:text-ink"
          >
            <Phone className="h-4 w-4" strokeWidth={1.7} /> +1 (512) 555-0199
          </a>
          <a
            href="mailto:hello@homekeyrealty.com"
            className="mb-2.5 flex items-center gap-2 text-[0.92rem] text-muted transition-colors hover:text-ink"
          >
            <Mail className="h-4 w-4" strokeWidth={1.7} /> hello@homekeyrealty.com
          </a>
          <span className="block text-[0.92rem] text-muted">500 Congress Ave, Austin, TX</span>
        </div>

        <div>
          <h4 className="mb-4 text-[0.95rem] font-semibold">Follow</h4>
          <div className="flex gap-2.5">
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full bg-cream text-ink transition-colors hover:bg-ink hover:text-white"
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="flex flex-wrap justify-between gap-2.5 border-t border-black/10 pt-6 text-[0.85rem] text-muted">
        <span>© 2026 HomeKey Realty. All rights reserved.</span>
        <span className="flex gap-3">
          <a href="#" className="transition-colors hover:text-ink">
            Privacy
          </a>
          ·
          <a href="#" className="transition-colors hover:text-ink">
            Terms
          </a>
        </span>
      </div>
    </footer>
  );
}
