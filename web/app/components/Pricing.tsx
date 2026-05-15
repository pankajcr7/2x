import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "/ forever",
    description: "Try LawSimple before you trust it.",
    features: [
      "1 notice / month",
      "Plain-language explanation",
      "All 10+ Indian languages",
      "Watermarked PDF reply preview"
    ],
    cta: "Start free",
    highlight: false
  },
  {
    name: "Pro",
    price: "₹299",
    period: "/ month",
    badge: "Most popular",
    description: "Built for the freelancer or shopkeeper.",
    features: [
      "20 notices / month",
      "Unlimited language switching",
      "Reply letters & contracts as clean PDFs",
      "Family vault with up to 4 members",
      "WhatsApp uploads",
      "₹99 / extra complex notice"
    ],
    cta: "Start 14-day Pro trial",
    highlight: true
  },
  {
    name: "Business",
    price: "₹1,499",
    period: "/ month",
    description: "For MSMEs, brands and small teams.",
    features: [
      "Unlimited notices & contracts",
      "Multi-user team workspace",
      "GST · employment · vendor packs",
      "Priority lawyer matching (~12 hrs)",
      "Dedicated account manager",
      "API & WhatsApp Business inbox"
    ],
    cta: "Talk to sales",
    highlight: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="container py-20 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">Pricing</span>
        <h2 className="section-heading mt-3 mx-auto">
          One scary notice elsewhere costs ₹15,000.
          <br className="hidden sm:block" />
          <span className="text-brand-700">A year of LawSimple costs less.</span>
        </h2>
        <p className="section-lede mx-auto">
          No hidden charges. Cancel anytime. Pay through UPI, cards, or
          netbanking.
        </p>
      </div>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.name}
            className={cn(
              "relative flex flex-col rounded-3xl border bg-white p-7 shadow-soft",
              p.highlight
                ? "border-brand-700 ring-2 ring-brand-700/30 shadow-glow"
                : "border-ink-200"
            )}
          >
            {p.badge ? (
              <span className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-accent-500 px-3 py-1 text-xs font-semibold text-white">
                <Sparkles className="h-3 w-3" />
                {p.badge}
              </span>
            ) : null}
            <h3 className="text-lg font-semibold text-ink-950">{p.name}</h3>
            <p className="mt-1 text-sm text-ink-600">{p.description}</p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-4xl font-semibold text-ink-950">
                {p.price}
              </span>
              <span className="text-sm text-ink-500">{p.period}</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-ink-700">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      p.highlight ? "text-brand-700" : "text-brand-600"
                    )}
                  />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="#waitlist"
              className={cn(
                "mt-8 w-full text-center",
                p.highlight ? "btn-primary" : "btn-secondary"
              )}
            >
              {p.cta}
            </a>
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-xs text-ink-500">
        Lawyer consultations (when needed) start at ₹499 — fixed-fee, never a
        surprise bill. LawSimple takes a small platform commission; you pay the
        lawyer directly.
      </p>
    </section>
  );
}
