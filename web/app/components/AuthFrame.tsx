import Link from "next/link";
import type { ReactNode } from "react";

interface AuthFrameProps {
  eyebrow: string;
  title: ReactNode;
  subtitle: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthFrame({
  eyebrow,
  title,
  subtitle,
  aside,
  children,
  footer
}: AuthFrameProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-paper-200">
      <header className="relative z-10 border-b border-ink-900/12">
        <div className="container flex h-[64px] items-center justify-between">
          <Link
            href="/"
            aria-label="LawSimple home"
            className="group inline-flex items-baseline gap-2"
          >
            <span className="font-serif text-[22px] font-semibold tracking-tightest text-ink-900">
              LawSimple
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-seal-500">
              Beta
            </span>
          </Link>
          <Link
            href="/"
            className="text-[13.5px] font-medium text-ink-700 hover:text-ink-900"
          >
            ← Back to home
          </Link>
        </div>
      </header>

      <main className="container relative z-10 grid grid-cols-1 gap-12 py-14 lg:grid-cols-[1.05fr_minmax(0,520px)] lg:gap-20 lg:py-20">
        <section aria-label="Context" className="self-center">
          <p className="small-caps text-seal-500">{eyebrow}</p>
          <h1 className="mt-3 font-serif text-[40px] leading-[1.04] tracking-tightest text-ink-900 md:text-[52px]">
            {title}
          </h1>
          <div className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.65] text-ink-700">
            {subtitle}
          </div>
          {aside ? <div className="mt-10">{aside}</div> : null}
        </section>

        <section
          aria-label="Form"
          className="relative self-center rounded-none border border-ink-900/14 bg-paper-50 px-7 py-8 shadow-[0_22px_36px_-28px_rgba(19,16,10,0.32)] md:px-9 md:py-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute left-7 top-7 h-9 w-9 border border-ink-900/40"
          />
          <div className="relative">{children}</div>
          {footer ? (
            <div className="mt-7 border-t border-ink-900/10 pt-5 text-[13px] text-ink-600">
              {footer}
            </div>
          ) : null}
        </section>
      </main>

      <p className="container relative z-10 py-6 text-[12px] uppercase tracking-[0.18em] text-ink-500">
        © 2026 LawSimple Technologies Pvt. Ltd. ·{" "}
        <Link href="/" className="underline-offset-2 hover:underline">
          Privacy &amp; DPDP
        </Link>{" "}
        ·{" "}
        <Link href="/" className="underline-offset-2 hover:underline">
          Terms
        </Link>
      </p>
    </div>
  );
}
