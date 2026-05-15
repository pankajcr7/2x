import {
  FileText,
  ScrollText,
  Briefcase,
  HomeIcon,
  Scale,
  Banknote,
  ShieldCheck,
  Users,
  MessageSquareText,
  Lock
} from "lucide-react";

const FEATURES = [
  {
    icon: <FileText className="h-5 w-5" />,
    title: "GST & tax notices",
    body: "DRC-01, ASMT-10, scrutiny letters, income-tax notices — explained line by line."
  },
  {
    icon: <HomeIcon className="h-5 w-5" />,
    title: "Rental agreements",
    body: "11-month leases, eviction notices, deposit disputes. Tenant or landlord — we cover both."
  },
  {
    icon: <Briefcase className="h-5 w-5" />,
    title: "Employment contracts",
    body: "Offer letters, NDAs, termination notices, salary issues. For freelancers and small teams."
  },
  {
    icon: <Scale className="h-5 w-5" />,
    title: "Police & FIR matters",
    body: "Section 138 cheque bounce, complaints, court summons, consumer disputes — demystified."
  },
  {
    icon: <ScrollText className="h-5 w-5" />,
    title: "Smart reply generator",
    body: "One click → a fully formatted, lawyer-style reply letter you can print, sign and post."
  },
  {
    icon: <Banknote className="h-5 w-5" />,
    title: "Cheap verified lawyer booking",
    body: "Local, vernacular-speaking lawyers from ₹499. We vet every Bar Council ID before listing."
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Family & business vault",
    body: "Every notice, contract and reply in one secure place — searchable, taggable, shareable."
  },
  {
    icon: <MessageSquareText className="h-5 w-5" />,
    title: "WhatsApp first",
    body: "Forward any notice to our WhatsApp number and get the explanation back in 60 seconds."
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "DPDP Act compliant",
    body: "Consent-based, India-residency storage. Encrypted at rest. Deletable on demand."
  },
  {
    icon: <Lock className="h-5 w-5" />,
    title: "Private by default",
    body: "We never train models on your documents. Lawyers see only what you explicitly share."
  }
];

export function Features() {
  return (
    <section id="features" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-brand-50/40 to-white" />
      <div className="container py-20 sm:py-24">
        <div className="max-w-2xl">
          <span className="eyebrow">What you get</span>
          <h2 className="section-heading mt-3">
            Everything a small business or family needs — minus the lawyer
            bill.
          </h2>
          <p className="section-lede">
            One subscription replaces dozens of one-off lawyer trips, online
            templates, and frantic Google searches.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {FEATURES.map((f) => (
            <li
              key={f.title}
              className="group rounded-2xl border border-ink-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                {f.icon}
              </div>
              <h3 className="mt-4 text-sm font-semibold text-ink-950">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                {f.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
