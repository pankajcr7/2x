import { Quote } from "lucide-react";

const QUOTES = [
  {
    body: "I got a GST notice in English I couldn't read. LawSimple explained it in Marathi in 30 seconds, drafted the reply, and saved me a ₹12,000 CA bill.",
    name: "Ramesh Patil",
    role: "Owner, Patil General Stores · Pune"
  },
  {
    body: "As a freelance designer, I keep getting NDA and contract drafts. Now I run every one through LawSimple before signing. It's like having a 24/7 paralegal in my pocket.",
    name: "Sneha Iyer",
    role: "Freelance designer · Coimbatore"
  },
  {
    body: "My father got a property notice that confused our whole family. LawSimple translated the entire thing into Tamil — even my mother understood it.",
    name: "Karthik Subramanian",
    role: "Software engineer · Chennai"
  },
  {
    body: "Section 138 cheque bounce. Used the reply template, sent it, recovered ₹1.2L. Cost me ₹299, not ₹20,000.",
    name: "Anjali Verma",
    role: "Founder, small e-commerce brand · Jaipur"
  }
];

export function Testimonials() {
  return (
    <section className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-accent-50/40 to-white" />
      <div className="container py-20 sm:py-24">
        <div className="max-w-2xl">
          <span className="eyebrow">Real stories</span>
          <h2 className="section-heading mt-3">
            Shopkeepers, freelancers and families who stopped overpaying.
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {QUOTES.map((q) => (
            <figure
              key={q.name}
              className="card relative flex h-full flex-col gap-4"
            >
              <Quote className="absolute right-5 top-5 h-7 w-7 text-brand-200" />
              <blockquote className="text-base leading-relaxed text-ink-800">
                {q.body}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-brand-700 text-sm font-semibold text-white">
                  {q.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink-950">
                    {q.name}
                  </div>
                  <div className="text-xs text-ink-500">{q.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
