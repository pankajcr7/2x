"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "../lib/auth";

const LANGUAGE_LABELS: Record<string, string> = {
  hi: "Hindi",
  bn: "Bengali",
  ta: "Tamil",
  te: "Telugu",
  mr: "Marathi",
  gu: "Gujarati",
  kn: "Kannada",
  ml: "Malayalam",
  pa: "Punjabi",
  or: "Odia",
  ur: "Urdu",
  en: "English"
};

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper-200">
        <p className="font-serif italic text-ink-600">Loading your vault…</p>
      </div>
    );
  }

  const displayName = user.name || "friend";
  const phoneFmt = `+91 ${user.phone.slice(0, 5)} ${user.phone.slice(5)}`;
  const localeLabel = LANGUAGE_LABELS[user.locale] || "Hindi";

  return (
    <div className="min-h-screen bg-paper-200">
      <header className="border-b border-ink-900/12">
        <div className="container flex h-[64px] items-center justify-between">
          <Link
            href="/"
            aria-label="LawSimple home"
            className="inline-flex items-baseline gap-2"
          >
            <span className="font-serif text-[22px] font-semibold tracking-tightest text-ink-900">
              LawSimple
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-seal-500">
              Beta
            </span>
          </Link>
          <div className="flex items-center gap-5 text-[13.5px] text-ink-700">
            <span className="hidden md:inline">{phoneFmt}</span>
            <button
              type="button"
              onClick={() => {
                signOut();
                router.push("/");
              }}
              className="border-b border-ink-900 pb-px hover:text-seal-600 hover:border-seal-600"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="container py-12 lg:py-16">
        <section className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <p className="small-caps text-seal-500">Your vault</p>
            <h1 className="mt-3 font-serif text-[44px] leading-[1.04] tracking-tightest text-ink-900 md:text-[56px]">
              Hello, {displayName}.<br />
              <em className="font-medium text-seal-600">
                Nothing&apos;s landed yet.
              </em>
            </h1>
            <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.65] text-ink-700">
              When you forward your first notice on WhatsApp, it&apos;ll appear
              right here — alongside the plain-language explanation in{" "}
              {localeLabel}, the drafted reply, and (if you ask) a shortlist of
              vetted local lawyers at flat fees.
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <a
                href="https://wa.me/918000000000?text=Hi%2C%20I%27d%20like%20to%20share%20a%20notice."
                className="group block border border-ink-900/15 bg-paper-50 p-6 transition hover:border-ink-900"
              >
                <p className="small-caps text-seal-500">Step 1</p>
                <p className="mt-3 font-serif text-[22px] leading-tight text-ink-900">
                  Forward a notice on WhatsApp →
                </p>
                <p className="mt-3 text-[13.5px] text-ink-600">
                  To <span className="font-serif">+91 80000-LAWSIM</span>. Photo,
                  PDF or voice note in any of 12 languages.
                </p>
              </a>
              <div className="border border-dashed border-ink-900/20 bg-paper-100 p-6">
                <p className="small-caps text-ink-500">Step 2 — automatic</p>
                <p className="mt-3 font-serif text-[22px] leading-tight text-ink-700">
                  We&apos;ll write back in 8 minutes.
                </p>
                <p className="mt-3 text-[13.5px] text-ink-600">
                  You don&apos;t need to do anything here. The reply lands on
                  WhatsApp <em>and</em> in this vault at the same time.
                </p>
              </div>
            </div>
          </div>

          <aside className="self-start border border-ink-900/14 bg-paper-50 p-7">
            <p className="small-caps text-ink-500">Your profile</p>
            <dl className="mt-5 divide-y divide-ink-900/10 text-[14.5px]">
              <div className="flex justify-between py-3">
                <dt className="text-ink-600">Name</dt>
                <dd className="font-medium text-ink-900">
                  {user.name || "Not set yet"}
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-ink-600">WhatsApp</dt>
                <dd className="font-medium text-ink-900">{phoneFmt}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-ink-600">Replies in</dt>
                <dd className="font-medium text-ink-900">{localeLabel}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-ink-600">Plan</dt>
                <dd className="font-medium uppercase tracking-wider text-ink-900">
                  {user.plan}
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-[13px] text-ink-600">
              On the <span className="uppercase tracking-wider">Free</span> plan
              you get one notice per month. Switching to{" "}
              <span className="uppercase tracking-wider">Pro</span> for ₹299/mo
              gives you unlimited explanations, draft replies, and lifetime
              vault for up to 4 family members.
            </p>
            <Link
              href="/#pricing"
              className="mt-5 inline-flex border-b border-ink-900 pb-px text-[14px] font-medium text-ink-900 hover:text-seal-600 hover:border-seal-600"
            >
              See pricing →
            </Link>
          </aside>
        </section>

        <section className="mt-16 border-t border-ink-900/12 pt-10">
          <p className="small-caps text-ink-500">Recent activity</p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <EmptyRow
              n="01"
              title="Inbox"
              line="No notices yet — when you forward one, it lands here."
            />
            <EmptyRow
              n="02"
              title="Drafted replies"
              line="Replies we draft will appear once you say go-ahead on WhatsApp."
            />
            <EmptyRow
              n="03"
              title="Lawyer bookings"
              line="You can book a verified local lawyer from any notice screen."
            />
          </div>
        </section>
      </main>
    </div>
  );
}

function EmptyRow({
  n,
  title,
  line
}: {
  n: string;
  title: string;
  line: string;
}) {
  return (
    <div className="border-t border-ink-900/12 pt-5">
      <div className="flex items-baseline gap-3">
        <span className="font-serif text-seal-500">{n}</span>
        <h3 className="font-serif text-[20px] leading-tight text-ink-900">
          {title}
        </h3>
      </div>
      <p className="mt-2 text-[14px] leading-[1.6] text-ink-600">{line}</p>
    </div>
  );
}
