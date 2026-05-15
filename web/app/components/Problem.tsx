import { AlertCircle, Banknote, FileWarning } from "lucide-react";

const PROBLEMS = [
  {
    icon: <FileWarning className="h-5 w-5 text-accent-600" />,
    title: "Confusing English notices",
    body: "GST DRC-01, Section 138, FSSAI orders — written in dense legalese that no shopkeeper signed up to decode."
  },
  {
    icon: <Banknote className="h-5 w-5 text-accent-600" />,
    title: "₹5,000–20,000 lawyer fees",
    body: "Even a 20-minute consult costs more than your weekly grocery bill. So most people just… don't go."
  },
  {
    icon: <AlertCircle className="h-5 w-5 text-accent-600" />,
    title: "Ignoring it = bigger trouble",
    body: "Missed deadlines mean penalties, sealed shops, frozen bank accounts, and avoidable court cases."
  }
];

export function Problem() {
  return (
    <section className="container py-16 sm:py-20">
      <div className="grid items-end gap-10 lg:grid-cols-2">
        <div>
          <span className="eyebrow">The problem</span>
          <h2 className="section-heading mt-3">
            One scary letter shouldn't cost your week's earnings.
          </h2>
          <p className="section-lede">
            Almost every Indian shopkeeper, freelancer, tenant, or family deals
            with legal paperwork they never asked for. The system assumes you
            speak fluent legal English — and that you can afford ₹15,000 every
            time you can't.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-1">
          {PROBLEMS.map((p) => (
            <li key={p.title} className="card flex gap-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-50">
                {p.icon}
              </div>
              <div>
                <h3 className="text-base font-semibold text-ink-950">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-ink-600">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
