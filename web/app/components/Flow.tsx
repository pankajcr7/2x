import { ArrowRight } from "lucide-react";

/**
 * Replaces the old "4-step grid" how-it-works section. We show what comes in
 * vs what goes out for a single real notice, then a fine timeline of the next
 * 8 minutes.
 */
export function Flow() {
  return (
    <section id="flow" className="relative">
      <div className="rule" />
      <div className="container py-20 sm:py-24 lg:py-28">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="small-caps">Chapter 01 · How it works</p>
            <h2 className="mt-4 font-serif text-[40px] font-medium leading-[1.04] tracking-tightest text-ink-900 sm:text-[52px]">
              You forward.
              <br />
              We <span className="italic text-seal-500">translate</span>.
              <br />
              You decide.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-[58ch] text-[17px] leading-[1.6] text-ink-700">
              No app to download. Take a photo of any notice or contract,
              forward it on WhatsApp, and the reply comes back like a friend
              who happens to be a lawyer — except a friend who actually picks
              up on the eighth ring.
            </p>
          </div>
        </div>

        {/* Compare: what arrives vs. what we send back */}
        <div className="mt-14 grid items-stretch gap-x-10 gap-y-10 lg:grid-cols-[1fr_auto_1fr]">
          {/* LEFT — what arrives */}
          <div>
            <p className="small-caps text-ink-500">
              Mon · 08 May · 11:14 am
            </p>
            <p className="mt-2 font-serif text-[14px] italic text-ink-500">
              what landed in the post box
            </p>
            <div className="mt-4 border-l-2 border-ink-900/20 pl-5">
              <p className="font-serif text-[18px] leading-[1.6] text-ink-900">
                “Notice for recovery of tax not paid / short paid for the tax
                period Apr–Sep 2024 under Section 73 of the CGST Act, 2017 …
                determined as payable ₹42,300 … 30 days … failing which
                proceedings shall be initiated under Section 79.”
              </p>
              <p className="mt-3 text-[13px] text-ink-500">
                Form GST DRC-01 · Office of the Superintendent, Indore-II
              </p>
            </div>
          </div>

          {/* Middle arrow on desktop, divider rule on mobile */}
          <div
            className="hidden self-center text-seal-500 lg:block"
            aria-hidden
          >
            <ArrowRight className="h-9 w-9" strokeWidth={1.5} />
          </div>

          {/* RIGHT — what we send back */}
          <div>
            <p className="small-caps text-seal-500">
              11:16 am · WhatsApp reply
            </p>
            <p
              className="mt-2 font-serif text-[14px] italic text-ink-500"
              lang="hi"
            >
              <span className="devanagari">रकेश, घबराइए मत।</span>{" "}
              what we sent back to Rakesh
            </p>
            <div className="mt-4 rounded-sm bg-paper-100 p-5 ring-1 ring-ink-900/10">
              <p
                lang="hi"
                className="devanagari font-serif text-[17px] leading-[1.7] text-ink-900"
              >
                GST दफ़्तर कह रहा है कि अप्रैल–सितंबर 2024 के बीच आपने ₹42,300
                कम टैक्स भरा है। उन्होंने धारा 73 के तहत यह नोटिस भेजा है, जो
                सबसे हल्की धारा है — जुर्माना सिर्फ़ 10% लगेगा, और 7 जून तक
                जवाब देना है। नीचे तीन रास्ते हैं।
              </p>
              <ul className="mt-4 space-y-2 text-[14px] text-ink-800">
                <li>
                  <span className="font-medium text-ink-900">A.</span>{" "}
                  If the ₹42,300 is correct → pay before 7&nbsp;June, no
                  penalty. (We can generate the GST DRC-03 challan for you.)
                </li>
                <li>
                  <span className="font-medium text-ink-900">B.</span>{" "}
                  If it&apos;s wrong → we drafted your reply under §73(9)
                  with the four invoices that look mismatched.{" "}
                  <a href="#waitlist" className="text-seal-600 underline">
                    Show me the draft
                  </a>
                </li>
                <li>
                  <span className="font-medium text-ink-900">C.</span>{" "}
                  Want a lawyer? Adv. <span className="text-ink-900">
                    Priya Nair
                  </span>{" "}
                  in Indore handles DRC-01 for ₹1,499 flat.{" "}
                  <a href="#waitlist" className="text-seal-600 underline">
                    Book her
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Slim timeline of the first 8 minutes */}
        <div className="mt-20">
          <p className="small-caps">The first 8 minutes</p>
          <ol className="mt-5 grid gap-y-4 sm:grid-cols-4">
            {[
              {
                t: "0:00",
                title: "You forward the photo",
                body: "To +91 80000-LAWSIM on WhatsApp."
              },
              {
                t: "0:40",
                title: "We OCR the notice",
                body: "Hindi, Tamil, Marathi, Bengali — handwriting included."
              },
              {
                t: "1:30",
                title: "Plain-language reply",
                body: "What it says · why it matters · what your options are."
              },
              {
                t: "8:00",
                title: "A reply letter, ready",
                body: "Drafted under the right section. Lawyer-reviewed if you want."
              }
            ].map((s, i) => (
              <li key={s.t} className="relative">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-[28px] font-medium text-seal-500">
                    {s.t}
                  </span>
                  <span className="text-[12px] uppercase tracking-[0.18em] text-ink-400">
                    Step {i + 1}
                  </span>
                </div>
                <p className="mt-2 font-serif text-[18px] leading-[1.3] text-ink-900">
                  {s.title}
                </p>
                <p className="mt-1 text-[14px] leading-[1.5] text-ink-600">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
