import { Store, Briefcase, HomeIcon, Users, ArrowRight } from "lucide-react";

const PERSONAS = [
  {
    icon: <Store className="h-5 w-5" />,
    title: "Shopkeepers",
    body: "GST, FSSAI, shops & establishments, labour notices — handled in your local language, before the deadline hits.",
    quote: "“Saved me a ₹12,000 lawyer fee on a single GST notice.”",
    cite: "Ramesh, kirana store, Indore"
  },
  {
    icon: <Briefcase className="h-5 w-5" />,
    title: "Freelancers & consultants",
    body: "Client contracts, NDAs, payment recovery letters, income-tax notices. Ship faster, get paid on time.",
    quote: "“Sent a Section 138 reply in 10 minutes. Got my ₹1.2L back.”",
    cite: "Sneha, freelance designer, Pune"
  },
  {
    icon: <HomeIcon className="h-5 w-5" />,
    title: "Tenants & landlords",
    body: "Rental agreements, eviction notices, deposit disputes — both sides explained fairly.",
    quote: "“Finally understood my rental agreement before signing.”",
    cite: "Faizan, tenant, Bengaluru"
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Families",
    body: "Municipal demands, police complaints, family disputes, school fee issues — all in one secure vault.",
    quote: "“My mother understood the property notice — finally.”",
    cite: "Anjali, software engineer, Chennai"
  }
];

export function UseCases() {
  return (
    <section className="container py-20 sm:py-24">
      <div className="max-w-2xl">
        <span className="eyebrow">Who it's for</span>
        <h2 className="section-heading mt-3">
          Built for the 50 crore Indians who never had a family lawyer.
        </h2>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {PERSONAS.map((p) => (
          <article
            key={p.title}
            className="card relative overflow-hidden transition hover:shadow-glow"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-700 text-white">
                {p.icon}
              </div>
              <h3 className="text-lg font-semibold text-ink-950">
                {p.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              {p.body}
            </p>
            <blockquote className="mt-5 border-l-2 border-accent-500 pl-3">
              <p className="text-sm italic text-ink-800">{p.quote}</p>
              <footer className="mt-1 text-xs text-ink-500">— {p.cite}</footer>
            </blockquote>
            <a
              href="#waitlist"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              Start free for {p.title.toLowerCase()}
              <ArrowRight className="h-4 w-4" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
