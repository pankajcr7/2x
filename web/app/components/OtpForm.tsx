"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  normalizePhone,
  requestOtp,
  verifyOtpAndSession,
  type VerifyOtpResponse
} from "../lib/auth";

export const LANGUAGES = [
  { code: "hi", label: "हिंदी / Hindi" },
  { code: "bn", label: "বাংলা / Bengali" },
  { code: "ta", label: "தமிழ் / Tamil" },
  { code: "te", label: "తెలుగు / Telugu" },
  { code: "mr", label: "मराठी / Marathi" },
  { code: "gu", label: "ગુજરાતી / Gujarati" },
  { code: "kn", label: "ಕನ್ನಡ / Kannada" },
  { code: "ml", label: "മലയാളം / Malayalam" },
  { code: "pa", label: "ਪੰਜਾਬੀ / Punjabi" },
  { code: "or", label: "ଓଡ଼ିଆ / Odia" },
  { code: "ur", label: "اُردُو / Urdu" },
  { code: "en", label: "English" }
];

interface OtpFormProps {
  mode: "login" | "register";
  redirectTo?: string;
  onAuthenticated?: (result: VerifyOtpResponse) => void;
}

type Step = "phone" | "code";

export function OtpForm({
  mode,
  redirectTo = "/dashboard",
  onAuthenticated
}: OtpFormProps) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [locale, setLocale] = useState("hi");
  const [code, setCode] = useState("");
  const [devCode, setDevCode] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const codeInputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (step === "code") codeInputRef.current?.focus();
  }, [step]);

  async function handleSendCode(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    const normalized = normalizePhone(phone);
    if (!normalized) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (mode === "register" && !name.trim()) {
      setError("Please tell us your first name so we can write to you properly.");
      return;
    }
    setPending(true);
    try {
      const res = await requestOtp(normalized);
      setPhone(normalized);
      setDevCode(res.devCode);
      setStep("code");
      setInfo(
        res.devCode
          ? `Code sent. (Dev mode — your code is ${res.devCode}.)`
          : `We sent a 6-digit code to +91 ${normalized.slice(0, 5)} ${normalized.slice(5)}.`
      );
    } catch (err) {
      setError((err as { message?: string }).message || "Could not send the code.");
    } finally {
      setPending(false);
    }
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const digits = code.replace(/\D/g, "");
    if (digits.length !== 6) {
      setError("Enter the 6-digit code we sent you.");
      return;
    }
    setPending(true);
    try {
      const res = await verifyOtpAndSession({
        phone,
        code: digits,
        name: mode === "register" ? name.trim() : undefined,
        locale: mode === "register" ? locale : undefined
      });
      onAuthenticated?.(res);
      router.push(redirectTo);
    } catch (err) {
      setError(
        (err as { message?: string }).message ||
          "That code doesn't match. Please try again."
      );
    } finally {
      setPending(false);
    }
  }

  async function handleResend() {
    setError(null);
    setInfo(null);
    setPending(true);
    try {
      const res = await requestOtp(phone);
      setDevCode(res.devCode);
      setInfo(
        res.devCode
          ? `New code sent. (Dev mode — your code is ${res.devCode}.)`
          : "We sent a new code."
      );
    } catch (err) {
      setError((err as { message?: string }).message || "Could not resend.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-7">
      <div>
        <p className="small-caps text-ink-500">
          {mode === "login" ? "Sign in" : "Create your vault"}
        </p>
        <h2 className="mt-2 font-serif text-[26px] leading-tight tracking-tightest text-ink-900">
          {step === "phone" ? (
            mode === "login" ? (
              <>
                Welcome back.<br />
                <em className="font-medium text-seal-600">
                  Enter your number.
                </em>
              </>
            ) : (
              <>
                Let&apos;s get you set up.<br />
                <em className="font-medium text-seal-600">It takes 30 seconds.</em>
              </>
            )
          ) : (
            <>
              Check your phone.<br />
              <em className="font-medium text-seal-600">
                Enter the 6 digits.
              </em>
            </>
          )}
        </h2>
      </div>

      {step === "phone" ? (
        <form onSubmit={handleSendCode} className="space-y-5">
          {mode === "register" ? (
            <div>
              <label
                htmlFor="auth-name"
                className="small-caps mb-2 block text-ink-600"
              >
                What should we call you?
              </label>
              <input
                id="auth-name"
                type="text"
                autoComplete="given-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="First name"
                className="w-full border-b border-ink-900/30 bg-transparent px-1 py-2 text-[17px] text-ink-900 placeholder-ink-400 focus:border-ink-900 focus:outline-none"
              />
            </div>
          ) : null}

          <div>
            <label
              htmlFor="auth-phone"
              className="small-caps mb-2 block text-ink-600"
            >
              Your WhatsApp number
            </label>
            <div className="flex items-end gap-3 border-b border-ink-900/30 pb-1 focus-within:border-ink-900">
              <span className="font-serif text-[18px] text-ink-700">+91</span>
              <input
                id="auth-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="98765 43210"
                className="w-full bg-transparent px-1 py-2 text-[17px] tracking-wider text-ink-900 placeholder-ink-400 focus:outline-none"
              />
            </div>
            <p className="mt-2 text-[12.5px] text-ink-500">
              We&apos;ll send a 6-digit code to your WhatsApp.
            </p>
          </div>

          {mode === "register" ? (
            <div>
              <label
                htmlFor="auth-lang"
                className="small-caps mb-2 block text-ink-600"
              >
                Read replies in
              </label>
              <select
                id="auth-lang"
                value={locale}
                onChange={(e) => setLocale(e.target.value)}
                className="w-full border-b border-ink-900/30 bg-transparent px-1 py-2 text-[16px] text-ink-900 focus:border-ink-900 focus:outline-none"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          {error ? (
            <p className="font-serif text-[14.5px] italic text-seal-600">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="btn-ink w-full !rounded-none disabled:opacity-60"
          >
            {pending ? "Sending code…" : "Send me a code →"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerify} className="space-y-5">
          <div>
            <label
              htmlFor="auth-code"
              className="small-caps mb-2 block text-ink-600"
            >
              6-digit code
            </label>
            <input
              ref={codeInputRef}
              id="auth-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) =>
                setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="• • • • • •"
              className="w-full border-b border-ink-900/30 bg-transparent px-1 py-3 text-center font-serif text-[28px] tracking-[0.5em] text-ink-900 placeholder-ink-400 focus:border-ink-900 focus:outline-none"
            />
            <p className="mt-2 text-[12.5px] text-ink-500">
              Sent to +91 {phone.slice(0, 5)} {phone.slice(5)}.{" "}
              <button
                type="button"
                onClick={() => setStep("phone")}
                className="underline-offset-2 hover:underline"
              >
                Change number
              </button>
              .
            </p>
            {info ? (
              <p className="mt-1 font-serif text-[13px] italic text-ink-600">
                {info}
              </p>
            ) : null}
          </div>

          {error ? (
            <p className="font-serif text-[14.5px] italic text-seal-600">
              {error}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={pending}
              className="btn-ink flex-1 !rounded-none disabled:opacity-60"
            >
              {pending ? "Verifying…" : "Verify and continue →"}
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={handleResend}
              className="text-[13.5px] font-medium text-ink-600 underline-offset-4 hover:text-ink-900 hover:underline disabled:opacity-50"
            >
              Resend code
            </button>
          </div>
          {devCode ? (
            <p className="text-[12.5px] text-ink-500">
              Dev tip: code is{" "}
              <span className="font-serif text-ink-900">{devCode}</span>.
            </p>
          ) : null}
        </form>
      )}
    </div>
  );
}
