import Link from "next/link";
import { Logo } from "./Logo";

const COLS = [
  {
    title: "Product",
    items: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "Languages", href: "#languages" }
    ]
  },
  {
    title: "Use cases",
    items: [
      { label: "Shopkeepers & MSMEs", href: "#use-cases" },
      { label: "Freelancers", href: "#use-cases" },
      { label: "Tenants & landlords", href: "#use-cases" },
      { label: "Families", href: "#use-cases" }
    ]
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "#" },
      { label: "Lawyers, join us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press kit", href: "#" }
    ]
  },
  {
    title: "Legal",
    items: [
      { label: "Terms of service", href: "#" },
      { label: "Privacy policy", href: "#" },
      { label: "DPDP compliance", href: "#" },
      { label: "Contact", href: "#" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-white">
      <div className="container py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_3fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-600">
              LawSimple AI helps Indian shopkeepers, freelancers and families
              understand legal notices, draft replies, and find affordable
              local lawyers — all in their mother tongue.
            </p>
            <p className="mt-4 text-xs text-ink-500">
              LawSimple AI is a technology platform and not a law firm. We
              connect users with independent advocates registered with the Bar
              Council of India.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-ink-700 hover:text-brand-700"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ink-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} LawSimple AI Pvt. Ltd. Made in India,
            for Bharat.
          </p>
          <p className="text-xs text-ink-500">
            Data hosted in India · DPDP Act 2023 ready · Built with ♥ in
            Bengaluru
          </p>
        </div>
      </div>
    </footer>
  );
}
