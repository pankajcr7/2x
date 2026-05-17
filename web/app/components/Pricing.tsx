/**
 * Pricing — replaces the 3-card layout with "Most popular" badge. Just a
 * calm table. The middle column is emphasized only by being mid-priced, not
 * by a sticker.
 */

const ROWS: Array<{
  label: string;
  free: React.ReactNode;
  pro: React.ReactNode;
  business: React.ReactNode;
}> = [
  {
    label: "Price",
    free: <span className="font-serif text-[32px]">₹0</span>,
    pro: (
      <>
        <span className="font-serif text-[32px]">₹299</span>
        <span className="ml-1 text-[13px] text-ink-500">/ month</span>
      </>
    ),
    business: (
      <>
        <span className="font-serif text-[32px]">₹1,499</span>
        <span className="ml-1 text-[13px] text-ink-500">/ month</span>
      </>
    )
  },
  {
    label: "Plain-language explanations",
    free: "1 notice / month",
    pro: "Unlimited",
    business: "Unlimited, priority queue"
  },
  {
    label: "Drafted replies",
    free: "View only",
    pro: "Unlimited",
    business: "Unlimited + DOCX/PDF export"
  },
  {
    label: "Languages",
    free: "12 Indian + English",
    pro: "12 Indian + English",
    business: "12 Indian + English + custom dialect"
  },
  {
    label: "Per-notice extras",
    free: "₹99 each, after the first",
    pro: "Included",
    business: "Included"
  },
  {
    label: "Verified local lawyer",
    free: "Flat fee from ₹499",
    pro: "Flat fee from ₹499 (10% off)",
    business: "Flat fee from ₹499 (20% off)"
  },
  {
    label: "Family / business vault",
    free: "30-day history",
    pro: "Lifetime, up to 4 members",
    business: "Lifetime, up to 12 members"
  },
  {
    label: "WhatsApp number",
    free: "Shared",
    pro: "Shared",
    business: "Dedicated, with name + branding"
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="relative">
      <div className="rule" />
      <div className="container py-20 sm:py-24 lg:py-28">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="small-caps">Chapter 05 · Pricing</p>
            <h2 className="mt-4 font-serif text-[40px] font-medium leading-[1.04] tracking-tightest text-ink-900 sm:text-[52px]">
              Honest prices,
              <br />
              <span className="italic text-seal-500">printed clearly.</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="max-w-[52ch] text-[17px] leading-[1.6] text-ink-700">
              No "starts at" tricks, no annual lock-in, no "Most popular"
              stickers. Pay monthly, cancel in one tap. Your vault stays
              readable on the free plan even if you stop paying.
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="mt-12 overflow-x-auto">
          <table className="min-w-[760px] w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-ink-900/20">
                <th className="py-5 pr-6 align-bottom font-normal">
                  <p className="small-caps">Plan</p>
                </th>
                <th className="py-5 px-6 align-bottom font-normal">
                  <p className="small-caps">Free</p>
                  <p className="mt-2 font-serif text-[20px] font-medium text-ink-900">
                    Free
                  </p>
                  <p className="mt-1 text-[12.5px] italic text-ink-500">
                    Try us with one notice
                  </p>
                </th>
                <th className="py-5 px-6 align-bottom font-normal bg-paper-100">
                  <p className="small-caps text-seal-500">Pro</p>
                  <p className="mt-2 font-serif text-[20px] font-medium text-ink-900">
                    For a household / one shop
                  </p>
                  <p className="mt-1 text-[12.5px] italic text-ink-500">
                    What most people pick
                  </p>
                </th>
                <th className="py-5 px-6 align-bottom font-normal">
                  <p className="small-caps">Business</p>
                  <p className="mt-2 font-serif text-[20px] font-medium text-ink-900">
                    For a small firm
                  </p>
                  <p className="mt-1 text-[12.5px] italic text-ink-500">
                    Up to 12 employees / properties
                  </p>
                </th>
              </tr>
            </thead>
            <tbody className="text-[15px] text-ink-800">
              {ROWS.map((row, i) => (
                <tr
                  key={row.label}
                  className={i !== ROWS.length - 1 ? "border-b border-ink-900/10" : ""}
                >
                  <th
                    scope="row"
                    className="py-4 pr-6 align-top font-normal text-ink-500"
                  >
                    {row.label}
                  </th>
                  <td className="py-4 px-6 align-top">{row.free}</td>
                  <td className="py-4 px-6 align-top bg-paper-100">{row.pro}</td>
                  <td className="py-4 px-6 align-top">{row.business}</td>
                </tr>
              ))}
              <tr>
                <td className="py-6 pr-6"></td>
                <td className="py-6 px-6">
                  <a href="#waitlist" className="btn-quiet">
                    Start free
                  </a>
                </td>
                <td className="py-6 px-6 bg-paper-100">
                  <a href="#waitlist" className="btn-ink !rounded-none">
                    Pick Pro
                  </a>
                </td>
                <td className="py-6 px-6">
                  <a href="#waitlist" className="btn-quiet">
                    Talk to us
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Security & DPDP footnote — replaces the old 4-card Security section */}
        <p className="mt-10 max-w-[78ch] text-[13.5px] leading-[1.6] text-ink-500">
          <span className="text-ink-700">Where your documents live.</span>{" "}
          Encrypted at rest with AES-256 in AWS Mumbai (ap-south-1). Never
          shared, never used to train models. You can ask for full deletion
          any time under the DPDP Act, 2023 — we process the request within
          7 days and confirm in writing. Lawyers on our panel are
          independently engaged by you, not by us, so privilege stays
          between you and them.
        </p>
      </div>
    </section>
  );
}
