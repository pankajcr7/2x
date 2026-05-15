"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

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
    } catch (err) {
      setStatus("error");
      setError(
        "Something went wrong on our side. Please try again in a minute."
      );
    }
  }

  return (
    <section id="waitlist" className="container py-20 sm:py-24">
      <div className="relative overflow-hidden rounded-3xl border border-brand-700/20 bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 px-6 py-12 text-white shadow-glow sm:px-10 sm:py-14">
        <div
          className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.35),transparent_55%)]"
          aria-hidden
        />
        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              Limited early access
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              Don't wait for the next scary notice.
              <br />
              Get LawSimple on your phone today.
            </h2>
            <p className="mt-4 max-w-xl text-white/80">
              Drop your number — we'll text you the moment you can start.
              No spam, no calls, just one welcome SMS in your language.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent-300" /> 14-day Pro
                trial
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent-300" /> No credit
                card
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent-300" /> Cancel
                anytime
              </li>
            </ul>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-2xl bg-white p-5 text-ink-900 shadow-soft sm:p-6"
          >
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-500">
              Mobile number
            </label>
            <div className="mt-1.5 flex items-center rounded-xl border border-ink-200 bg-ink-50 px-3 focus-within:border-brand-700 focus-within:ring-2 focus-within:ring-brand-700/20">
              <span className="text-sm font-medium text-ink-600">+91</span>
              <input
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="ml-2 w-full bg-transparent py-3 text-sm outline-none placeholder:text-ink-400"
                required
              />
            </div>

            <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-ink-500">
              Preferred language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-ink-200 bg-white px-3 py-3 text-sm outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-700/20"
            >
              <option value="hi">हिंदी (Hindi)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="bn">বাংলা (Bengali)</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="gu">ગુજરાતી (Gujarati)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="ml">മലയാളം (Malayalam)</option>
              <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
              <option value="ur">اردو (Urdu)</option>
              <option value="en">English</option>
            </select>

            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="btn-primary mt-5 w-full disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting…
                </>
              ) : status === "success" ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  You're on the list
                </>
              ) : (
                <>
                  Join the waitlist
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            {status === "error" && error ? (
              <p className="mt-3 text-xs text-accent-700">{error}</p>
            ) : null}
            {status === "success" ? (
              <p className="mt-3 text-xs text-brand-700">
                Thanks! We'll SMS you the moment your spot is ready.
              </p>
            ) : null}
            <p className="mt-3 text-[11px] leading-relaxed text-ink-500">
              By signing up, you agree to our Terms and Privacy Policy.
              We'll only message you about LawSimple AI.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
