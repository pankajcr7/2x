"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Is LawSimple a law firm? Can it give me legal advice?",
    a: "No. LawSimple is a technology platform that explains documents and helps you draft replies. Anything that needs legal advice — signing a contract, replying to a court summons, filing a case — we route to a verified lawyer on our panel at a fixed fee starting at ₹499."
  },
  {
    q: "Which Indian languages do you really support today?",
    a: "Hindi, Tamil, Bengali, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Urdu, Odia, English — and we read Devanagari, Bengali, Tamil, Telugu, Kannada, Malayalam, Gurmukhi and Oriya scripts from your photo, including most handwriting. If your language isn't on this list, please don't pay us — wait, write to us, and we'll add it."
  },
  {
    q: "Do I need a smartphone or laptop to use this?",
    a: "A phone with WhatsApp is enough. Take a photo of the notice — front and back — forward it, and the reply comes back as a text or voice note in your chosen language. The web dashboard is for when you want to save things, share with family, or book a lawyer."
  },
  {
    q: "Where do my documents actually live?",
    a: "Encrypted at rest in AWS Mumbai (ap-south-1). They never leave India, are never used to train models, and you can request full deletion under the DPDP Act 2023 — we'll confirm in writing within 7 days."
  },
  {
    q: "What if my notice is genuinely complex?",
    a: "We flag it as high-urgency in the reply itself and offer to book a verified local lawyer — fixed fee, no per-minute billing. For Section 138 cheque-bounce, GST appeals, RERA, property disputes and family matters we already have lawyer-vetted templates in 14 cities."
  },
  {
    q: "Do I have to pay before I see anything?",
    a: "No. Sign up free, forward your first notice, read the plain-language explanation. Payment only kicks in for the second notice in a month, generating a downloadable reply, or booking a lawyer. We don't ask for a card on signup."
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "One tap in your dashboard. No support call, no retention scripts, no pop-up asking if you really mean it. Your vault drops to read-only — you can still see what you've stored — and you can resubscribe whenever."
  }
];

export function FAQ() {
  // Open by default — readers shouldn't have to click to read the answer to
  // the first question.
  const [open, setOpen] = useState<Set<number>>(new Set([0]));

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <section id="faq" className="relative">
      <div className="rule" />
      <div className="container py-20 sm:py-24 lg:py-28">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="small-caps">Chapter 06 · FAQ</p>
            <h2 className="mt-4 font-serif text-[40px] font-medium leading-[1.04] tracking-tightest text-ink-900 sm:text-[44px]">
              Questions
              <br />
              <span className="italic text-seal-500">
                we&apos;ve actually been asked.
              </span>
            </h2>
            <p className="mt-6 max-w-[36ch] text-[15px] leading-[1.55] text-ink-600">
              Still unsure?{" "}
              <a
                href="#waitlist"
                className="border-b border-ink-900 hover:text-seal-600 hover:border-seal-600"
              >
                Try one notice for free
              </a>{" "}
              — that&apos;s the fastest way to know if we fit your life.
            </p>
          </div>

          <ol className="lg:col-span-8 space-y-3 border-t border-ink-900/15">
            {FAQS.map((f, i) => {
              const isOpen = open.has(i);
              return (
                <li
                  key={f.q}
                  className="border-b border-ink-900/15"
                >
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className="flex w-full items-baseline gap-5 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-[16px] font-medium text-seal-500 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-serif text-[19px] leading-[1.35] text-ink-900">
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className={`mt-1.5 font-serif text-[20px] text-ink-500 transition ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="pb-6 pl-11 pr-10 text-[16px] leading-[1.65] text-ink-700">
                      {f.a}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
