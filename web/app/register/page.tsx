import Link from "next/link";
import { AuthFrame } from "../components/AuthFrame";
import { OtpForm } from "../components/OtpForm";

export const metadata = {
  title: "Create your vault — LawSimple",
  description:
    "Create a LawSimple vault to forward any legal notice and read the reply in your language."
};

export default function RegisterPage() {
  return (
    <AuthFrame
      eyebrow="Create your vault"
      title={
        <>
          Tell us your number<br />
          <em className="font-medium text-seal-600">and your language.</em>
        </>
      }
      subtitle={
        <>
          One number, one place to keep every notice and every reply. We&apos;ll send a
          welcome message in the language you pick — and you can change it later
          without losing anything.
        </>
      }
      aside={
        <div className="space-y-4 text-[13.5px] text-ink-600">
          <div>
            <p className="small-caps text-ink-500">What you get from minute one</p>
            <ul className="mt-3 space-y-2.5">
              <li className="flex gap-3">
                <span className="font-serif text-seal-500">01</span>
                <span>
                  A private WhatsApp inbox to forward any notice — photo, PDF, or
                  voice note in your language.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-serif text-seal-500">02</span>
                <span>
                  Plain-language explanations within 8 minutes; a drafted reply
                  ready within an hour.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-serif text-seal-500">03</span>
                <span>
                  A vault that holds every notice and every reply, encrypted in
                  AWS Mumbai. You can delete it any time.
                </span>
              </li>
            </ul>
          </div>
          <p>
            Already with us?{" "}
            <Link
              href="/login"
              className="border-b border-ink-900 pb-px text-ink-900 hover:text-seal-600 hover:border-seal-600"
            >
              Sign in →
            </Link>
          </p>
        </div>
      }
      footer={
        <p>
          By continuing you agree to our{" "}
          <Link href="/" className="border-b border-ink-900/40 pb-px text-ink-800">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/" className="border-b border-ink-900/40 pb-px text-ink-800">
            Privacy / DPDP
          </Link>{" "}
          notice. We&apos;ll never call you, we&apos;ll never sell your number, and
          you can ask for a full deletion any time.
        </p>
      }
    >
      <OtpForm mode="register" />
    </AuthFrame>
  );
}
