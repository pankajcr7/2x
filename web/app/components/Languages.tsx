const LANGS = [
  { name: "हिंदी", english: "Hindi" },
  { name: "தமிழ்", english: "Tamil" },
  { name: "বাংলা", english: "Bengali" },
  { name: "తెలుగు", english: "Telugu" },
  { name: "मराठी", english: "Marathi" },
  { name: "ગુજરાતી", english: "Gujarati" },
  { name: "ಕನ್ನಡ", english: "Kannada" },
  { name: "മലയാളം", english: "Malayalam" },
  { name: "ਪੰਜਾਬੀ", english: "Punjabi" },
  { name: "اردو", english: "Urdu" },
  { name: "ଓଡ଼ିଆ", english: "Odia" },
  { name: "অসমীয়া", english: "Assamese" },
  { name: "English", english: "English" }
];

export function Languages() {
  const items = [...LANGS, ...LANGS];

  return (
    <section
      id="languages"
      className="border-y border-ink-200/70 bg-white py-12"
    >
      <div className="container">
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow">Built for Bharat</span>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
            Works in 10+ Indian languages — and English too.
          </h2>
          <p className="mt-3 max-w-xl text-sm text-ink-600 sm:text-base">
            Speak, type, or upload in any of these. Get back an answer in the
            same script you use at home.
          </p>
        </div>
      </div>

      <div
        className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        aria-hidden
      >
        <div className="flex w-max animate-marquee gap-3 px-4">
          {items.map((l, i) => (
            <div
              key={`${l.english}-${i}`}
              className="inline-flex items-center gap-3 rounded-2xl border border-ink-200 bg-white px-5 py-3 shadow-soft"
            >
              <span className="text-base font-semibold text-ink-950">
                {l.name}
              </span>
              <span className="text-xs uppercase tracking-wider text-ink-500">
                {l.english}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
