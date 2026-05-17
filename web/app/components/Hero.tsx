import { NoticeLetter } from "./NoticeLetter";

export function Hero() {
  return (
    <section className="relative">
      <div className="container pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12 lg:items-end">
          {/* Left: editorial copy */}
          <div className="lg:col-span-7">
            <p className="small-caps">
              An Indian product · For Indian paperwork
            </p>

            <h1 className="mt-7 max-w-[18ch] font-serif text-[44px] font-medium leading-[1.02] tracking-tightest text-ink-900 sm:text-[58px] md:text-[68px] lg:text-[74px]">
              The scary letter from the{" "}
              <span className="italic text-seal-500">GST officer</span>?
              <br className="hidden sm:block" />
              It isn&apos;t actually scary.
            </h1>

            <p
              lang="hi"
              className="devanagari mt-5 max-w-[28ch] text-[20px] leading-[1.45] text-ink-700 sm:text-[22px]"
            >
              कानूनी नोटिस, अब अपनी भाषा में — सरल, सीधी,{" "}
              <span className="text-seal-500">और सही जवाब के साथ।</span>
            </p>

            <p className="mt-7 max-w-[52ch] text-[17px] leading-[1.6] text-ink-700 sm:text-[18px]">
              Forward any notice to our WhatsApp. We reply with what it{" "}
              <em className="font-serif italic text-ink-900">actually</em>{" "}
              means — in Hindi, Tamil, Bengali or 10 other languages — plus a
              ready-to-send reply, plus a local lawyer if you want one. Fixed
              fees from ₹299. No mystery bills.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href="#waitlist" className="btn-ink !rounded-none">
                Forward me a sample notice
                <span aria-hidden>→</span>
              </a>
              <a href="#flow" className="btn-quiet">
                See how it works
              </a>
            </div>

            <p className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-ink-500">
              <span>
                <span className="font-medium text-ink-700">₹299/mo</span> ·
                unlimited explanations
              </span>
              <span aria-hidden className="text-ink-300">
                ·
              </span>
              <span>Stored in Mumbai · never used for training</span>
              <span aria-hidden className="text-ink-300">
                ·
              </span>
              <span>WhatsApp + web</span>
            </p>
          </div>

          {/* Right: scanned-letter card with marginalia */}
          <div className="lg:col-span-5">
            <div className="relative">
              <span
                aria-hidden
                className="marginalia absolute -left-2 -top-7 hidden text-[15px] sm:block"
              >
                ↳ what landed in Rakesh&apos;s post box, 8&nbsp;May
              </span>
              <NoticeLetter />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
