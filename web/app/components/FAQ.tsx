"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Is LawSimple AI a law firm? Can it give me legal advice?",
    a: "No. LawSimple is a technology platform that explains documents and helps you draft replies. For any decision with serious legal or financial consequences, we strongly recommend confirming with one of our verified lawyers (fixed-fee, starting at ₹499)."
  },
  {
    q: "Which Indian languages do you support today?",
    a: "Hindi, Tamil, Bengali, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Urdu, Odia, Assamese and English. You can upload a notice in one language and get the explanation back in another."
  },
  {
    q: "Do I need a smartphone or laptop to use this?",
    a: "A basic smartphone with WhatsApp is enough. You can simply forward any notice photo or PDF to our WhatsApp number and get the explanation back as a voice or text reply in your language."
  },
  {
    q: "How safe are my documents?",
    a: "All documents are encrypted at rest (AES-256) and stored in AWS Mumbai (ap-south-1). They never leave India, are never used to train models, and you can request deletion at any time under the DPDP Act 2023."
  },
  {
    q: "What if my notice is genuinely complex?",
    a: "LawSimple will flag it as high urgency and offer to instantly book a verified local lawyer in your city — fixed-fee, starting at ₹499 for a 20-minute consult. No mysterious bills."
  },
  {
    q: "Do I have to pay before I see anything?",
    a: "No. You can sign up for free, upload your first notice, and read the AI explanation without paying a single rupee. Payment only kicks in for the second notice in a month, generating reply letters, or booking a lawyer."
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes — one click in your dashboard. No support call, no retention scripts. Your vault stays read-only on the free plan."
  }
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="container py-20 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-heading mt-3">Questions, answered.</h2>
          <p className="section-lede">
            Still unsure?{" "}
            <a href="#waitlist" className="text-brand-700 hover:underline">
              Try a notice for free
            </a>{" "}
            — it's the fastest way to see if LawSimple fits your life.
          </p>
        </div>
        <ul className="divide-y divide-ink-200 rounded-2xl border border-ink-200 bg-white">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-ink-950 sm:text-base">
                    {f.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-ink-500 transition",
                      isOpen && "rotate-180 text-brand-700"
                    )}
                  />
                </button>
                {isOpen ? (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-ink-600 sm:text-[15px]">
                    {f.a}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
