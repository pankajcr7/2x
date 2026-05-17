/**
 * A paper-like reproduction of a real GST DRC-01 notice — the kind a small
 * shop owner in Indore would actually receive. Used in the hero to make the
 * problem feel concrete instead of abstract.
 *
 * The red-pen oval and the handwritten Hindi marginalia are part of the
 * visual: it's how a real person would mark up a scary letter before
 * forwarding it to us.
 */
export function NoticeLetter() {
  return (
    <figure
      className="paper-letter relative mx-auto w-full max-w-[480px] -rotate-[1.4deg] px-7 pt-7 pb-8 text-[12.5px] leading-[1.55] text-ink-800 sm:text-[13px]"
      aria-label="Sample GST DRC-01 notice"
    >
      {/* Faux watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-serif text-[68px] uppercase tracking-[0.5em] text-ink-900/[0.03]"
      >
        Original
      </span>

      <header className="flex items-start justify-between border-b border-ink-900/15 pb-3 text-[11px] uppercase tracking-[0.18em] text-ink-600">
        <div>
          <div className="text-ink-900">Office of the Superintendent</div>
          <div>Central GST · Range-II, Indore</div>
        </div>
        <div className="text-right">
          <div>F.No. DRC-01/2025-26</div>
          <div>Dated: 08-May-2026</div>
        </div>
      </header>

      <div className="mt-4 flex items-baseline justify-between">
        <p className="font-serif text-[16px] font-medium text-ink-900">
          To,
        </p>
        <span className="text-[10.5px] uppercase tracking-[0.22em] text-seal-500">
          Form GST DRC-01
        </span>
      </div>

      <p className="mt-1 font-serif text-[14px] text-ink-900">
        M/s Rakesh General Stores
        <br />
        Plot 14, MR-9 Road, Indore (M.P.) 452010
      </p>

      <p className="mt-4">
        Sub: <span className="font-medium">Notice for recovery of tax</span>{" "}
        not paid / short paid for the tax period{" "}
        <span className="seal-underline px-0.5">Apr&nbsp;–&nbsp;Sep&nbsp;2024</span>{" "}
        under Section 73 of the CGST Act, 2017.
      </p>

      <p className="mt-3">
        On scrutiny of returns filed in GSTR-3B and GSTR-1, a discrepancy
        amounting to{" "}
        <span className="relative inline-block px-2 py-0.5">
          <span className="scribble absolute inset-0" aria-hidden />
          <span className="relative font-semibold text-ink-900">
            ₹42,300
          </span>
        </span>{" "}
        towards tax, interest and penalty is determined as payable. You are
        hereby directed to remit the said amount within{" "}
        <span className="relative inline-block px-2 py-0.5">
          <span className="scribble absolute inset-0" aria-hidden />
          <span className="relative font-semibold text-ink-900">
            30 days
          </span>
        </span>{" "}
        of receipt of this notice, failing which proceedings shall be
        initiated under Section 79.
      </p>

      <p className="mt-3 text-ink-700">
        Sd/-
        <br />
        <span className="text-ink-900">N. Verma</span> · Superintendent,
        CGST Range-II
      </p>

      {/* Marginalia in red — what a Hindi-speaking shop owner would scribble */}
      <span
        aria-hidden
        lang="hi"
        className="devanagari absolute -right-3 top-24 hidden rotate-[6deg] font-serif text-[13px] italic text-seal-500 md:block"
      >
        “यह क्या है?? <br />
        ₹42,000?”
      </span>

      <span
        aria-hidden
        className="marginalia absolute -right-2 bottom-16 hidden rotate-[-4deg] text-[13px] md:block"
      >
        7&nbsp;June&nbsp;deadline
      </span>

      {/* Stamp */}
      <span
        aria-hidden
        className="absolute -bottom-3 -right-1 inline-flex h-16 w-16 -rotate-[8deg] items-center justify-center rounded-full border-[1.5px] border-seal-500/70 font-serif text-[9px] uppercase tracking-[0.16em] text-seal-500/80"
      >
        <span className="leading-tight">
          GST
          <br />
          OFFICE
          <br />
          INDORE
        </span>
      </span>
    </figure>
  );
}
