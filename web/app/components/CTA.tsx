"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function CTA() {
  const [phone, setPhone] = useState("");
  const [language, setLanguage] = useState("hi");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setError(null);

    const clean = phone.replace(/\D/g, "");
    if (clean.length < 10) {
      setStatus("error");
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    try {
      const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
      if (!base) {
        // No backend wired in this preview build — succeed locally so the
        // page still feels alive.
        await new Promise((r) => setTimeout(r, 600));
        setStatus("success");
        return;
      }
      const res = await fetch(`${base}/v1/waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: clean, language })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Something went wrong on our side. Please try again in a minute.");
    }
  }

  return (
    <section id="waitlist" className="relative bg-paper-300/60">
      <div className="rule" />
      <div className="container py-20 sm:py-24 lg:py-28">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12 lg:items-start">
          {/* Left column — copy */}
          <div className="lg:col-span-6">
            <p className="small-caps">Chapter 07 · Sign up</p>
            <h2 className="mt-4 font-serif text-[44px] font-medium leading-[1.02] tracking-tightest text-ink-900 sm:text-[56px]">
              Tell us where
              <br />
              to <span className="italic text-seal-500">text you.</span>
            </h2>
            <p className="mt-6 max-w-[44ch] text-[17px] leading-[1.6] text-ink-700">
              Drop your number. The first message you&apos;ll get is a hello
              from us in your language with a link to forward your first
              notice. After that, we&apos;ll only message you when something
              changes about your case. No newsletter, no promotions.
            </p>

            <ul className="mt-8 space-y-2 font-serif text-[16px] text-ink-800">
              <li>
                <span className="text-seal-500">·</span> One welcome SMS, in
                your language.
              </li>
              <li>
                <span className="text-seal-500">·</span> Your number is
                stored separately from your documents.
              </li>
              <li>
                <span className="text-seal-500">·</span> Stop in one reply,
                without an unsubscribe maze.
              </li>
            </ul>
          </div>

          {/* Right column — envelope-style form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={onSubmit}
              className="relative bg-paper-100 p-8 ring-1 ring-ink-900/20 sm:p-10"
              aria-describedby={error ? "waitlist-error" : undefined}
            >
              {/* Dashed perforation top-edge — like a tear-off form */}
              <span
                aria-hidden
                className="absolute -top-px left-0 right-0 h-px"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, #13100a 0, #13100a 4px, transparent 4px, transparent 9px)"
                }}
              />

              <p className="small-caps">From the LawSimple desk</p>

              {status === "success" ? (
                <div className="mt-4 font-serif">
                  <p className="text-[26px] leading-[1.3] text-ink-900">
                    You&apos;re in. We&apos;ll write to you when{" "}
                    <span className="italic text-seal-500">
                      it&apos;s your turn.
                    </span>
                  </p>
                  <p className="mt-4 text-[15px] not-italic text-ink-600">
                    We&apos;re onboarding 100 people a week from{" "}
                    <span lang="hi" className="devanagari">
                      हिंदी
                    </span>
                    , Tamil and Bengali first. Most numbers hear from us
                    within 7&nbsp;days.
                  </p>
                </div>
              ) : (
                <>
                  <p className="mt-3 font-serif text-[22px] leading-[1.3] text-ink-900 sm:text-[26px]">
                    Send me my first notice
                    <br />
                    <span className="italic text-seal-500">
                      in {languageLabel(language)}.
                    </span>
                  </p>

                  <div className="mt-7">
                    <label
                      htmlFor="phone"
                      className="small-caps block"
                    >
                      WhatsApp number
                    </label>
                    <div className="mt-1.5 flex items-baseline gap-2 border-b border-ink-900 pb-2">
                      <span className="font-serif text-[20px] text-ink-700">
                        +91
                      </span>
                      <input
                        id="phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder="98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-transparent font-serif text-[20px] tracking-wide text-ink-900 outline-none placeholder:text-ink-300"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label
                      htmlFor="lang"
                      className="small-caps block"
                    >
                      Reply me in
                    </label>
                    <select
                      id="lang"
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="mt-1.5 w-full appearance-none border-b border-ink-900 bg-transparent pb-2 font-serif text-[18px] text-ink-900 outline-none"
                    >
                      <option value="hi">हिंदी — Hindi</option>
                      <option value="ta">தமிழ் — Tamil</option>
                      <option value="bn">বাংলা — Bengali</option>
                      <option value="te">తెలుగు — Telugu</option>
                      <option value="mr">मराठी — Marathi</option>
                      <option value="gu">ગુજરાતી — Gujarati</option>
                      <option value="kn">ಕನ್ನಡ — Kannada</option>
                      <option value="ml">മലയാളം — Malayalam</option>
                      <option value="pa">ਪੰਜਾਬੀ — Punjabi</option>
                      <option value="or">ଓଡ଼ିଆ — Odia</option>
                      <option value="ur">اُردُو — Urdu</option>
                      <option value="en">English</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-ink mt-8 w-full !rounded-none disabled:opacity-70"
                  >
                    {status === "loading"
                      ? "Saving your number…"
                      : "Save my place →"}
                  </button>

                  {error ? (
                    <p
                      id="waitlist-error"
                      role="alert"
                      className="mt-3 font-serif text-[14px] italic text-seal-600"
                    >
                      {error}
                    </p>
                  ) : (
                    <p className="mt-3 text-[12.5px] italic text-ink-500">
                      We&apos;ll never call you. One SMS only. Stop with one
                      reply.
                    </p>
                  )}
                </>
              )}

              {/* Dashed perforation bottom-edge */}
              <span
                aria-hidden
                className="absolute -bottom-px left-0 right-0 h-px"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, #13100a 0, #13100a 4px, transparent 4px, transparent 9px)"
                }}
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function languageLabel(code: string): string {
  switch (code) {
    case "hi":
      return "Hindi";
    case "ta":
      return "Tamil";
    case "bn":
      return "Bengali";
    case "te":
      return "Telugu";
    case "mr":
      return "Marathi";
    case "gu":
      return "Gujarati";
    case "kn":
      return "Kannada";
    case "ml":
      return "Malayalam";
    case "pa":
      return "Punjabi";
    case "or":
      return "Odia";
    case "ur":
      return "Urdu";
    default:
      return "English";
  }
}
