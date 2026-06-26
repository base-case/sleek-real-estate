"use client";

import { useState, type FormEvent } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  Check,
  Send,
  CheckCircle2,
} from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  interest: string;
  budget: string;
  message: string;
  consent: boolean;
}

const empty: FormState = {
  name: "",
  email: "",
  phone: "",
  interest: "Buying a home",
  budget: "$200k – $500k",
  message: "",
  consent: false,
};

const contactInfo = [
  { icon: Phone, label: "Call us", value: "+1 (512) 555-0199", href: "tel:+15125550199" },
  { icon: Mail, label: "Email us", value: "hello@homekeyrealty.com", href: "mailto:hello@homekeyrealty.com" },
  { icon: MapPin, label: "Visit us", value: "500 Congress Ave, Austin, TX" },
  { icon: Clock, label: "Office hours", value: "Mon–Sat · 9:00 AM – 6:00 PM" },
];

const inputBase =
  "w-full rounded-2xl border bg-cream px-4 py-3 text-[0.95rem] text-ink outline-none transition placeholder:text-muted/70 focus:bg-white";

export default function CTA() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.phone && !/^[+\d][\d\s().-]{6,}$/.test(form.phone)) next.phone = "Enter a valid phone number.";
    if (!form.consent) next.consent = "Please accept to be contacted.";
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setSent(true);
  };

  const fieldError = (key: keyof FormState) =>
    errors[key] ? "border-red-400 bg-red-50/50" : "border-black/10";

  return (
    <section id="contact" className="mx-auto mt-28 w-[min(100%-2rem,80rem)]">
      <div className="grid overflow-hidden rounded-[34px] shadow-[var(--shadow-deep)] lg:grid-cols-[0.85fr_1.15fr]">
        {/* ---- Left: info panel ---- */}
        <aside className="flex flex-col gap-8 bg-ink p-8 text-white sm:p-10">
          <div>
            <span className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.16em] text-sage-light">
              Contact us
            </span>
            <h2 className="section-title mt-3 text-[clamp(1.9rem,3.4vw,2.8rem)]">
              Let&apos;s find your next home
            </h2>
            <p className="mt-4 max-w-[42ch] text-[0.97rem] leading-relaxed text-white/70">
              Tell us what you&apos;re looking for and one of our agents will get back to you within 24
              hours — no pressure, just expert guidance.
            </p>
          </div>

          <ul className="flex flex-col gap-5">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white/10">
                  <Icon className="h-5 w-5 text-sage-light" strokeWidth={1.8} />
                </span>
                <div>
                  <span className="block text-[0.78rem] uppercase tracking-wide text-white/50">
                    {label}
                  </span>
                  {href ? (
                    <a
                      href={href}
                      className="font-display text-[1.02rem] font-semibold transition-colors hover:text-sage-light"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="font-display text-[1.02rem] font-semibold">{value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-6 text-[0.85rem] text-white/60">
            <CheckCircle2 className="h-4 w-4 text-sage-light" strokeWidth={2} />
            Trusted by 1,200+ homeowners · No spam, ever
          </div>
        </aside>

        {/* ---- Right: form / success ---- */}
        <div className="bg-white p-8 sm:p-10">
          {sent ? (
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-sage/30">
                <Check className="h-8 w-8 text-ink" strokeWidth={2.4} />
              </span>
              <h3 className="section-title mt-6 text-[1.8rem]">Message sent!</h3>
              <p className="mt-3 max-w-[38ch] text-muted">
                Thanks, {form.name.split(" ")[0] || "there"}. One of our agents will reach out to{" "}
                <span className="font-medium text-ink">{form.email}</span> within 24 hours.
              </p>
              <button
                onClick={() => {
                  setForm(empty);
                  setSent(false);
                }}
                className="btn btn-ghost btn-md mt-7"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <Field label="Full name" error={errors.name}>
                  <span className="relative block">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" strokeWidth={1.7} />
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={`${inputBase} pl-11 ${fieldError("name")}`}
                    />
                  </span>
                </Field>

                {/* Email */}
                <Field label="Email address" error={errors.email}>
                  <span className="relative block">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" strokeWidth={1.7} />
                    <input
                      type="email"
                      placeholder="jane@email.com"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={`${inputBase} pl-11 ${fieldError("email")}`}
                    />
                  </span>
                </Field>

                {/* Phone */}
                <Field label="Phone (optional)" error={errors.phone}>
                  <span className="relative block">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" strokeWidth={1.7} />
                    <input
                      type="tel"
                      placeholder="+1 (512) 555-0199"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className={`${inputBase} pl-11 ${fieldError("phone")}`}
                    />
                  </span>
                </Field>

                {/* Interest */}
                <Field label="I'm interested in">
                  <Select
                    value={form.interest}
                    onChange={(v) => update("interest", v)}
                    options={["Buying a home", "Renting a home", "Selling a property", "Commercial space"]}
                  />
                </Field>
              </div>

              {/* Budget */}
              <Field label="Budget range">
                <Select
                  value={form.budget}
                  onChange={(v) => update("budget", v)}
                  options={["$200k – $500k", "$500k – $900k", "$900k – $1.5M", "$1.5M +", "Flexible"]}
                />
              </Field>

              {/* Message */}
              <Field label="Message">
                <textarea
                  rows={4}
                  placeholder="Tell us about your ideal home, preferred areas, timeline…"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${inputBase} resize-none border-black/10`}
                />
              </Field>

              {/* Consent */}
              <label className="flex cursor-pointer items-start gap-3 text-[0.9rem] text-muted">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => update("consent", e.target.checked)}
                  className="peer sr-only"
                />
                <span
                  className={`mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-md border transition ${
                    form.consent ? "border-ink bg-ink" : errors.consent ? "border-red-400" : "border-black/25"
                  }`}
                >
                  {form.consent && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
                </span>
                <span>
                  I agree to be contacted about my enquiry and accept the{" "}
                  <a href="#" className="font-medium text-ink underline underline-offset-2">
                    privacy policy
                  </a>
                  .
                  {errors.consent && (
                    <span className="mt-1 block text-[0.82rem] text-red-500">{errors.consent}</span>
                  )}
                </span>
              </label>

              <button type="submit" className="btn btn-dark btn-md mt-1 w-full sm:w-auto sm:self-start sm:px-9">
                <Send className="h-[18px] w-[18px]" strokeWidth={2} />
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---- Small helpers ---- */
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-display text-[0.82rem] font-semibold text-ink">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[0.82rem] text-red-500">{error}</span>}
    </label>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <span className="relative block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputBase} cursor-pointer border-black/10 pr-11`}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" strokeWidth={1.8} />
    </span>
  );
}
