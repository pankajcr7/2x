import Link from "next/link";
import { AuthFrame } from "../components/AuthFrame";
import { OtpForm } from "../components/OtpForm";

export const metadata = {
  title: "Sign in — LawSimple",
  description:
    "Sign in to LawSimple to read your notices, drafted replies and your family / business vault."
};

export default function LoginPage() {
  return (
    <AuthFrame
      eyebrow="Sign in"
      title={
        <>
          Welcome back.<br />
          <em className="font-medium text-seal-600">Pick up where you left off.</em>
        </>
      }
      subtitle={
        <>
          One number, one vault — every notice, draft and lawyer note from the last
          time you wrote in is right where you left it. We&apos;ll send a 6-digit code
          to your WhatsApp.
        </>
      }
      aside={
        <div className="space-y-3 text-[13.5px] text-ink-600">
          <p className="small-caps text-ink-500">If this is your first time</p>
          <p>
            New here?{" "}
            <Link
              href="/register"
              className="border-b border-ink-900 pb-px text-ink-900 hover:text-seal-600 hover:border-seal-600"
            >
              Create your vault →
            </Link>{" "}
            in under a minute. We never call you, we never sell your number.
          </p>
        </div>
      }
      footer={
        <p>
          Trouble signing in?{" "}
          <a
            href="https://wa.me/918000000000"
            className="border-b border-ink-900/40 pb-px text-ink-800 hover:border-ink-900"
          >
            Message +91 80000-LAWSIM
          </a>{" "}
          and we&apos;ll write back same day.
        </p>
      }
    >
      <OtpForm mode="login" />
    </AuthFrame>
  );
}
