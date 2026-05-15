import { Star, Users, FileCheck2, Languages } from "lucide-react";

const STATS = [
  {
    icon: <FileCheck2 className="h-5 w-5 text-brand-700" />,
    label: "Notices simplified",
    value: "12,400+"
  },
  {
    icon: <Users className="h-5 w-5 text-brand-700" />,
    label: "Shopkeepers & families",
    value: "3,800+"
  },
  {
    icon: <Star className="h-5 w-5 text-brand-700" />,
    label: "Average rating",
    value: "4.8 / 5"
  },
  {
    icon: <Languages className="h-5 w-5 text-brand-700" />,
    label: "Indian languages",
    value: "10+"
  }
];

export function TrustBar() {
  return (
    <section
      aria-label="Customer trust signals"
      className="border-y border-ink-200/70 bg-white/70"
    >
      <div className="container py-8">
        <ul className="grid grid-cols-2 gap-y-6 sm:grid-cols-4">
          {STATS.map((s) => (
            <li key={s.label} className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50">
                {s.icon}
              </div>
              <div>
                <div className="text-lg font-semibold text-ink-950">
                  {s.value}
                </div>
                <div className="text-xs uppercase tracking-wider text-ink-500">
                  {s.label}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
