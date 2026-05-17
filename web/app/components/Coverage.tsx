/**
 * Replaces "Features" — the 3-icon-card grid. We list, in a dense two-column
 * roll, the actual things people forward us. No emoji icons, no shadows, no
 * "AI-powered ✨" copy. Just a real menu.
 */

type Row = {
  title: string;
  body: string;
  tag?: string;
};

const ROWS: Row[] = [
  {
    title: "GST notices — DRC-01, ASMT-10, REG-17",
    body: "We map every paragraph to the section it's quoting, flag the actual amount being demanded, and draft a §73(9) or §61(3) reply with the right enclosures."
  },
  {
    title: "Cheque-bounce notices (NI Act §138)",
    body: "We tell you whether to ignore, deny, or pay — and if you want to fight, who to call. Statutory 15-day window tracked for you."
  },
  {
    title: "Rental & lease agreements",
    body: "Lock-in, escalation, security-deposit transfer, exit clauses — we mark each one in your language and redraft if you ask."
  },
  {
    title: "Employment contracts & MSME orders",
    body: "Non-compete, gardening leave, IP clauses, signing bonus claw-backs. We say it in one paragraph what HR usually buries in twelve."
  },
  {
    title: "Police complaints & FIR drafts",
    body: "We don't pretend to file your FIR for you — we draft it cleanly in the local language and tell you which thana, with the right sections.",
    tag: "with human review"
  },
  {
    title: "Consumer & RERA disputes",
    body: "Builder delays, OLX/Flipkart refunds, restaurant overcharging. Templates that worked before, adapted to your case."
  },
  {
    title: "Family agreements: gift deed, will, partition",
    body: "Plain-language draft + a list of which stamp duty and which sub-registrar in your city. Lawyer-reviewed before signing.",
    tag: "lawyer step required"
  },
  {
    title: "Court summons & income-tax notices",
    body: "We translate, calendar the deadline, and refuse to take a fee until you've spoken to a lawyer on our panel."
  }
];

export function Coverage() {
  return (
    <section className="relative bg-paper-300/60">
      <div className="rule" />
      <div className="container py-20 sm:py-24 lg:py-28">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="small-caps">Chapter 04 · What we cover</p>
            <h2 className="mt-4 font-serif text-[40px] font-medium leading-[1.04] tracking-tightest text-ink-900 sm:text-[52px]">
              Eight kinds of paper
              <br />
              <span className="italic text-seal-500">we read for you.</span>
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-[58ch] text-[17px] leading-[1.6] text-ink-700">
              We started with the eight things our beta users forwarded most.
              Each one has a templated reply we built with a lawyer; the AI
              adapts it to your specific notice in your specific language.
              Everything else we route to a human for now and don&apos;t
              charge you until you ask us to.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {ROWS.map((r, i) => (
            <div key={r.title} className="flex gap-6">
              <span className="font-serif text-[28px] font-medium text-seal-500/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h3 className="font-serif text-[20px] leading-[1.3] text-ink-900">
                  {r.title}
                </h3>
                <p className="mt-2 text-[15.5px] leading-[1.55] text-ink-700">
                  {r.body}
                </p>
                {r.tag ? (
                  <p className="mt-2 inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.18em] text-seal-600">
                    <span aria-hidden>·</span>
                    {r.tag}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
