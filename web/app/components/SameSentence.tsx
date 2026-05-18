/**
 * Replaces the old language marquee. We show the same sentence rendered in
 * twelve Indian scripts — proves the polyglot claim in one shot instead of
 * waving 12 emoji flags around.
 */

type Row = {
  lang: string;
  english: string; // e.g. "Hindi"
  native: string; // the language name in the native script
  sentence: string;
};

const ROWS: Row[] = [
  {
    lang: "hi",
    english: "Hindi",
    native: "हिंदी",
    sentence:
      "GST दफ़्तर अप्रैल–सितंबर 2024 के लिए आपसे ₹42,300 माँग रहा है, 7 जून तक।"
  },
  {
    lang: "bn",
    english: "Bengali",
    native: "বাংলা",
    sentence:
      "জিএসটি অফিস এপ্রিল–সেপ্টেম্বর ২০২৪-এর জন্য আপনার কাছে ৪২,৩০০ টাকা চাইছে, ৭ জুনের মধ্যে।"
  },
  {
    lang: "ta",
    english: "Tamil",
    native: "தமிழ்",
    sentence:
      "ஏப்ரல்–செப்டம்பர் 2024-க்கு GST அலுவலகம் உங்களிடம் ₹42,300 கேட்கிறது, ஜூன் 7-க்குள்."
  },
  {
    lang: "te",
    english: "Telugu",
    native: "తెలుగు",
    sentence:
      "ఏప్రిల్–సెప్టెంబర్ 2024 కోసం GST కార్యాలయం మిమ్మల్ని ₹42,300 అడుగుతోంది, జూన్ 7లోపు."
  },
  {
    lang: "mr",
    english: "Marathi",
    native: "मराठी",
    sentence:
      "GST कार्यालय एप्रिल–सप्टेंबर 2024 साठी तुमच्याकडून ₹42,300 मागत आहे, 7 जूनपर्यंत."
  },
  {
    lang: "gu",
    english: "Gujarati",
    native: "ગુજરાતી",
    sentence:
      "એપ્રિલ–સપ્ટેમ્બર 2024 માટે GST ઑફિસ તમારી પાસેથી ₹42,300 માગે છે, 7 જૂન સુધીમાં."
  },
  {
    lang: "kn",
    english: "Kannada",
    native: "ಕನ್ನಡ",
    sentence:
      "ಏಪ್ರಿಲ್–ಸೆಪ್ಟೆಂಬರ್ 2024ಕ್ಕೆ GST ಕಚೇರಿ ನಿಮ್ಮಿಂದ ₹42,300 ಕೇಳುತ್ತಿದೆ, ಜೂನ್ 7ರೊಳಗೆ."
  },
  {
    lang: "ml",
    english: "Malayalam",
    native: "മലയാളം",
    sentence:
      "ഏപ്രിൽ–സെപ്റ്റംബർ 2024ന് GST ഓഫീസ് നിങ്ങളിൽ നിന്ന് ₹42,300 ആവശ്യപ്പെടുന്നു, ജൂൺ 7നകം."
  },
  {
    lang: "pa",
    english: "Punjabi",
    native: "ਪੰਜਾਬੀ",
    sentence:
      "GST ਦਫ਼ਤਰ ਅਪ੍ਰੈਲ–ਸਤੰਬਰ 2024 ਲਈ ਤੁਹਾਡੇ ਤੋਂ ₹42,300 ਮੰਗ ਰਿਹਾ ਹੈ, 7 ਜੂਨ ਤੱਕ।"
  },
  {
    lang: "or",
    english: "Odia",
    native: "ଓଡ଼ିଆ",
    sentence:
      "ଏପ୍ରିଲ–ସେପ୍ଟେମ୍ବର 2024 ପାଇଁ GST କାର୍ଯ୍ୟାଳୟ ଆପଣଙ୍କଠାରୁ ₹42,300 ମାଗୁଛି, 7 ଜୁନ ସୁଦ୍ଧା।"
  },
  {
    lang: "ur",
    english: "Urdu",
    native: "اُردُو",
    sentence:
      "جی ایس ٹی دفتر اپریل–ستمبر 2024 کے لیے آپ سے ₹42,300 مانگ رہا ہے، 7 جون تک۔"
  },
  {
    lang: "en",
    english: "English",
    native: "English",
    sentence:
      "The GST office is asking you for ₹42,300 for April–September 2024, by 7 June."
  }
];

export function SameSentence() {
  return (
    <section className="relative bg-paper-300/60">
      <div className="rule" />
      <div className="container py-20 sm:py-24 lg:py-28">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="small-caps">Chapter 02 · Languages</p>
            <h2 className="mt-4 font-serif text-[40px] font-medium leading-[1.04] tracking-tightest text-ink-900 sm:text-[52px]">
              The same sentence,
              <br />
              <span className="italic text-seal-500">twelve ways.</span>
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-[58ch] text-[17px] leading-[1.6] text-ink-700">
              Below is the same GST notice, translated by our system into the
              twelve languages we ship with on day one. No rough machine
              translation — every line goes through a human reviewer in the
              first month so we stay honest while the AI gets better.
            </p>
          </div>
        </div>

        <ol className="mt-12 divide-y divide-ink-900/10 border-y border-ink-900/15">
          {ROWS.map((row) => (
            <li
              key={row.lang}
              className="grid grid-cols-1 gap-x-8 gap-y-1 py-4 sm:grid-cols-[160px_1fr] sm:py-5"
            >
              <div className="flex items-baseline gap-3">
                <span
                  lang={row.lang}
                  className={
                    row.lang === "hi" || row.lang === "mr"
                      ? "devanagari font-serif text-[20px] text-ink-900"
                      : "font-serif text-[20px] text-ink-900"
                  }
                >
                  {row.native}
                </span>
                <span className="text-[12px] uppercase tracking-[0.18em] text-ink-400">
                  {row.english}
                </span>
              </div>
              <p
                lang={row.lang}
                className={
                  row.lang === "hi" || row.lang === "mr"
                    ? "devanagari text-[17px] leading-[1.6] text-ink-800"
                    : "text-[17px] leading-[1.6] text-ink-800"
                }
                dir={row.lang === "ur" ? "rtl" : undefined}
              >
                {row.sentence}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-[60ch] text-[14px] italic text-ink-500">
          Coming next: Assamese, Sindhi, Kashmiri, Maithili, Konkani, Manipuri.
          If your language isn&apos;t here yet, write to us — we&apos;ll add
          it before charging you.
        </p>
      </div>
    </section>
  );
}
