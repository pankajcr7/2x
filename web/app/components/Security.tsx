import { Lock, ShieldCheck, FileLock2, Scale } from "lucide-react";

const ITEMS = [
  {
    icon: <Lock className="h-5 w-5" />,
    title: "Encrypted at rest",
    body: "Your documents are stored in AWS Mumbai with AES-256 server-side encryption. Only you decide who sees them."
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "India-only data residency",
    body: "All PII and documents stay in ap-south-1 (Mumbai). We never ship your files outside India."
  },
  {
    icon: <FileLock2 className="h-5 w-5" />,
    title: "No model training",
    body: "Your documents are never used to train AI models. Opt-in only for anonymised research samples."
  },
  {
    icon: <Scale className="h-5 w-5" />,
    title: "DPDP-Act 2023 ready",
    body: "Consent, deletion, and audit-trail features are built in — not an afterthought."
  }
];

export function Security() {
  return (
    <section className="container py-20 sm:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="eyebrow">Security & privacy</span>
          <h2 className="section-heading mt-3">
            Your legal documents are private.
            <br />
            Built that way from day one.
          </h2>
          <p className="section-lede">
            We handle some of the most sensitive paperwork in a family or
            business. So we treat it like a bank should treat money — not like
            a social network treats photos.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="pill">SSL / TLS 1.3</span>
            <span className="pill">AES-256 at rest</span>
            <span className="pill">DPDP 2023</span>
            <span className="pill">Bar Council compliant</span>
            <span className="pill">SOC-2 in progress</span>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {ITEMS.map((i) => (
            <li key={i.title} className="card">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                {i.icon}
              </div>
              <h3 className="mt-4 text-sm font-semibold text-ink-950">
                {i.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                {i.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
