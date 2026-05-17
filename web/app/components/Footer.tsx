/**
 * Replaces the corporate 4-column footer. Single typographic strip.
 */
export function Footer() {
  return (
    <footer className="relative">
      <div className="rule" />
      <div className="container py-10 sm:py-12">
        <div className="grid gap-x-12 gap-y-8 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-5">
            <p className="font-serif text-[24px] font-medium tracking-tightest text-ink-900">
              LawSimple
            </p>
            <p className="mt-2 max-w-[36ch] font-serif text-[15px] italic text-ink-600">
              Built in Bengaluru and Indore for the 50 million Indians who
              never wanted to talk to a lawyer in the first place.
            </p>
          </div>

          <ul className="sm:col-span-4 space-y-1.5 text-[13.5px] text-ink-700">
            <li className="small-caps !text-ink-400">Index</li>
            <li>
              <a href="#flow" className="hover:text-seal-600">
                01 · How it works
              </a>
            </li>
            <li>
              <a href="#stories" className="hover:text-seal-600">
                03 · Stories
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-seal-600">
                05 · Pricing
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-seal-600">
                06 · FAQ
              </a>
            </li>
          </ul>

          <ul className="sm:col-span-3 space-y-1.5 text-[13.5px] text-ink-700">
            <li className="small-caps !text-ink-400">Get in touch</li>
            <li>
              <a
                href="mailto:hello@lawsimple.ai"
                className="hover:text-seal-600"
              >
                hello@lawsimple.ai
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/918000000000"
                className="hover:text-seal-600"
              >
                WhatsApp +91 80000-LAWSIM
              </a>
            </li>
            <li className="text-ink-500">Mon–Sat · 9 am – 8 pm IST</li>
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-900/15 pt-5 text-[12.5px] text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} LawSimple Technologies Pvt. Ltd.
            CIN U72200KA2026PTC000000 · Bengaluru
          </p>
          <p className="flex flex-wrap gap-x-5">
            <a href="#" className="hover:text-seal-600">
              Privacy &amp; DPDP
            </a>
            <a href="#" className="hover:text-seal-600">
              Terms
            </a>
            <a href="#" className="hover:text-seal-600">
              Grievance officer
            </a>
          </p>
        </div>

        <p className="mt-6 text-[12px] italic leading-[1.55] text-ink-400">
          LawSimple is a technology platform, not a law firm. We do not
          provide legal advice. Lawyers listed on our panel are independent
          professionals — we vet them, but they represent you, not us.
        </p>
      </div>
    </footer>
  );
}
