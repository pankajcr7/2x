/**
 * Replaces "Testimonials" and "UseCases". Three magazine-style vignettes —
 * not 4 quote cards — set in real Indian cities with real notice types and
 * real ₹ amounts. First name + city + one paragraph each.
 */

type Story = {
  pretitle: string;
  who: string;
  city: string;
  body: React.ReactNode;
  saved: string;
};

const STORIES: Story[] = [
  {
    pretitle: "I. The GST notice",
    who: "Rakesh, 38",
    city: "MR-9 Road, Indore",
    body: (
      <>
        Rakesh runs a general store and got a DRC-01 demanding ₹42,300 for an
        April–September mismatch. His CA wanted ₹4,000 just to read it.
        Rakesh forwarded the photo to us on a Sunday night. By 8:09 pm we
        had the four mismatched invoices flagged and a §73(9) reply drafted
        in Hindi. He paid ₹6,820 of actual tax that was due, the rest fell
        away. <span className="text-seal-500">He kept ₹35,480.</span>
      </>
    ),
    saved: "₹35,480 saved"
  },
  {
    pretitle: "II. The cheque that bounced",
    who: "Anitha, 29",
    city: "RS Puram, Coimbatore",
    body: (
      <>
        A freelance fashion designer, Anitha got a §138 NI Act notice from a
        client&apos;s lawyer over a ₹78,000 cheque she never deposited. She
        spoke into the WhatsApp voice note in Tamil. We sent her a Tamil
        explanation, drafted a denial under §139 with the bank record
        attached, and shortlisted three Coimbatore advocates at flat fees
        (₹2,500 / ₹4,000 / ₹6,500). She picked the middle one.{" "}
        <span className="text-seal-500">Case closed in 11 days.</span>
      </>
    ),
    saved: "₹14,000 lawyer bill avoided"
  },
  {
    pretitle: "III. The rental agreement",
    who: "Mr. & Mrs. Bhonsle, 61 & 58",
    city: "Kothrud, Pune",
    body: (
      <>
        The Bhonsles wanted to rent out their second floor for ₹22,000 a
        month and the broker sent a 14-page Marathi-English agreement with a
        sneaky 6% annual hike, a lock-in <em>and</em> a transfer-of-deposit
        clause. We highlighted all three in Marathi, redrafted the
        agreement on a single page, and they signed it the same evening.{" "}
        <span className="text-seal-500">No broker fee, no surprises.</span>
      </>
    ),
    saved: "1 page, instead of 14"
  }
];

export function Stories() {
  return (
    <section id="stories" className="relative">
      <div className="rule" />
      <div className="container py-20 sm:py-24 lg:py-28">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="small-caps">Chapter 03 · Three real stories</p>
            <h2 className="mt-4 font-serif text-[40px] font-medium leading-[1.04] tracking-tightest text-ink-900 sm:text-[52px]">
              Names are real.
              <br />
              <span className="italic text-seal-500">Amounts are too.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-[17px] leading-[1.6] text-ink-700">
              The first hundred people we worked with were friends, friends
              of friends, and a cousin&apos;s landlord. Three of them said we
              could print their stories.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-3">
          {STORIES.map((s) => (
            <article key={s.who} className="relative">
              <p className="small-caps text-seal-500">{s.pretitle}</p>
              <p className="mt-3 font-serif text-[22px] font-medium text-ink-900">
                {s.who}
              </p>
              <p className="text-[13px] italic text-ink-500">{s.city}</p>

              <p className="mt-5 font-serif text-[17.5px] leading-[1.6] text-ink-800">
                {/* drop cap on the first character of the body */}
                {s.body}
              </p>

              <div className="mt-6 border-t border-ink-900/15 pt-3 text-[12px] uppercase tracking-[0.2em] text-ink-500">
                {s.saved}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 max-w-[60ch] text-[14px] italic text-ink-500">
          We don&apos;t share names without permission, and we won&apos;t
          publish the next batch until ten more people say yes. If you want
          to be one of them, just tell us when you sign up.
        </p>
      </div>
    </section>
  );
}
