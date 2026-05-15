import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  FileText,
  Languages,
  CheckCircle2,
  Clock,
  AlertTriangle
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-warm-radial" aria-hidden />
      <div
        className="absolute inset-0 bg-hero-grid bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
        aria-hidden
      />
      <div className="container relative pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="animate-fade-in-up">
            <span className="pill">
              <Sparkles className="h-3.5 w-3.5 text-accent-500" />
              AI legal help · 10+ Indian languages
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-ink-950 sm:text-5xl lg:text-[3.6rem]">
              Understand any legal notice
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent">
                in your own language.
              </span>
            </h1>
            <p
              lang="hi"
              className="devanagari mt-3 text-lg text-ink-700 sm:text-xl"
            >
              कोई भी कानूनी नोटिस, अब अपनी भाषा में — सरल हिंदी में।
            </p>
            <p className="mt-5 max-w-xl text-base text-ink-600 sm:text-lg">
              GST notice, rental agreement, employment contract or police
              complaint — upload it or just describe your situation. LawSimple
              AI explains it, drafts your reply, and books a verified local
              lawyer only if you actually need one. No ₹15,000 bills.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#waitlist" className="btn-primary">
                Get started free
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#how-it-works" className="btn-secondary">
                See how it works
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-600">
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-600" /> No credit
                card required
              </li>
              <li className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-600" /> Data stored
                in India
              </li>
              <li className="inline-flex items-center gap-2">
                <Languages className="h-4 w-4 text-brand-600" /> 10+ Indian
                languages
              </li>
            </ul>
          </div>

          <div className="relative">
            <HeroMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-600/15 via-accent-400/10 to-transparent blur-2xl" />
      <div className="rounded-3xl border border-ink-200 bg-white p-4 shadow-soft sm:p-5">
        <div className="flex items-center justify-between rounded-2xl bg-ink-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-medium text-ink-800">
            <FileText className="h-4 w-4 text-brand-700" />
            GST_Notice_DRC-01.pdf
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-accent-100 px-2.5 py-0.5 text-xs font-semibold text-accent-700">
            <AlertTriangle className="h-3 w-3" /> High urgency
          </span>
        </div>

        <div className="mt-4 rounded-2xl border border-ink-200 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-700">
            <Sparkles className="h-3.5 w-3.5" /> Plain-language explanation
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-800">
            The GST department is asking you to{" "}
            <strong>pay ₹42,300 in tax</strong> they say is short-paid for{" "}
            <strong>July 2024</strong>. You have{" "}
            <strong>30 days from 8 May</strong> to either pay or reply with
            evidence (invoices, GSTR-1).
          </p>
          <p
            lang="hi"
            className="devanagari mt-3 rounded-xl bg-ink-50 p-3 text-sm leading-relaxed text-ink-800"
          >
            जीएसटी विभाग कह रहा है कि आपने जुलाई 2024 में{" "}
            <strong>₹42,300 कम टैक्स</strong> भरा है। आपको{" "}
            <strong>8 मई से 30 दिन के अंदर</strong> या तो टैक्स भरना है या
            सबूत के साथ जवाब देना है।
          </p>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <Stat icon={<Clock className="h-4 w-4" />} label="Deadline" value="22 days" />
          <Stat icon={<FileText className="h-4 w-4" />} label="Reply draft" value="Ready" />
          <Stat icon={<ShieldCheck className="h-4 w-4" />} label="Lawyer" value="Optional" />
        </div>

        <div className="mt-4 flex gap-2">
          <button className="flex-1 rounded-xl bg-brand-700 px-3 py-2.5 text-sm font-semibold text-white">
            Generate reply letter
          </button>
          <button className="rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm font-semibold text-ink-800">
            Talk to a lawyer · ₹499
          </button>
        </div>
      </div>

      <div className="absolute -right-3 -top-3 rotate-3 rounded-xl border border-ink-200 bg-white px-3 py-2 text-xs font-medium text-ink-700 shadow-soft sm:-right-6 sm:-top-6">
        Saved <span className="text-brand-700">₹14,500</span> in lawyer fees
      </div>
      <div className="absolute -left-3 bottom-6 -rotate-6 rounded-xl border border-ink-200 bg-white px-3 py-2 text-xs font-medium text-ink-700 shadow-soft sm:-left-6">
        <span className="text-accent-600">●</span> Reply drafted in 18 seconds
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-ink-50 px-3 py-2">
      <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-ink-500">
        {icon}
        {label}
      </div>
      <div className="mt-1 text-sm font-semibold text-ink-900">{value}</div>
    </div>
  );
}
