import { Upload, Sparkles, FileSignature, UserCheck } from "lucide-react";

const STEPS = [
  {
    icon: <Upload className="h-5 w-5" />,
    title: "Upload or speak",
    body: "Snap a photo of the notice, upload a PDF, or just describe your problem in Hindi, Tamil, Bengali — whatever you speak at home.",
    accent: "from-brand-600 to-brand-800"
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: "AI explains it simply",
    body: "Get a clear, jargon-free summary in your language with urgency rating, deadline, and exactly what's being asked of you.",
    accent: "from-brand-500 to-brand-700"
  },
  {
    icon: <FileSignature className="h-5 w-5" />,
    title: "Get a reply, ready to send",
    body: "Auto-generate a properly formatted reply letter or agreement. Edit it, download as PDF, print, sign, post. Done.",
    accent: "from-accent-500 to-accent-700"
  },
  {
    icon: <UserCheck className="h-5 w-5" />,
    title: "Talk to a lawyer (only if you need)",
    body: "If your case is high-risk, book a verified local lawyer in your city for a fixed ₹499–999 consult. No surprise bills.",
    accent: "from-ink-700 to-ink-900"
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="container py-20 sm:py-24">
      <div className="max-w-2xl">
        <span className="eyebrow">How it works</span>
        <h2 className="section-heading mt-3">
          From scary notice to confident reply in 4 simple steps.
        </h2>
        <p className="section-lede">
          No legal degree, no English needed. Same flow whether you're a kirana
          owner in Indore or a freelancer in Coimbatore.
        </p>
      </div>
      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            className="card relative overflow-hidden flex flex-col"
          >
            <div
              className={`mb-4 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${s.accent} text-white shadow-soft`}
            >
              {s.icon}
            </div>
            <div className="text-sm font-semibold text-brand-700">
              Step {i + 1}
            </div>
            <h3 className="mt-1 text-lg font-semibold text-ink-950">
              {s.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              {s.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
