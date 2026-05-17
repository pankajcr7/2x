"use client";

import Link from "next/link";
import { useState } from "react";

const NAV = [
  { href: "#flow", label: "How it works" },
  { href: "#stories", label: "Stories" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30 border-b border-ink-900/12">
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

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-ink-700 transition hover:text-ink-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/login"
            className="text-[13.5px] font-medium text-ink-700 hover:text-ink-900"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="btn-ink !py-2 !px-4 !rounded-none"
          >
            Create your vault
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-9 w-9 items-center justify-center text-ink-800"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span className="block space-y-[5px]">
            <span className="block h-px w-5 bg-ink-900" />
            <span className="block h-px w-5 bg-ink-900" />
            <span className="block h-px w-5 bg-ink-900" />
          </span>
        </button>
      </div>

      {open ? (
        <div className="md:hidden border-t border-ink-900/10 bg-paper-100">
          <div className="container flex flex-col gap-1 py-3">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-1 py-2 text-[15px] font-medium text-ink-800"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="text-[15px] font-medium text-ink-800"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="btn-ink w-full !rounded-none"
              >
                Create your vault
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
