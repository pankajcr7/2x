import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"]
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-noto-serif-devanagari",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lawsimple.ai"),
  title: {
    default:
      "LawSimple — कानूनी नोटिस, अब अपनी भाषा में।",
    template: "%s · LawSimple"
  },
  description:
    "Forward any legal notice on WhatsApp. We send back a plain-language explanation, a ready reply, and (if you want) a local lawyer at a fixed fee — in Hindi, Tamil, Bengali and ten other Indian languages.",
  keywords: [
    "legal notice",
    "GST DRC-01",
    "rental agreement",
    "Section 138 cheque bounce",
    "Indian legal AI",
    "vernacular legal help",
    "DPDP",
    "MSME compliance"
  ],
  authors: [{ name: "LawSimple" }],
  openGraph: {
    title: "LawSimple — कानूनी नोटिस, अब अपनी भाषा में।",
    description:
      "Forward any legal notice on WhatsApp. We explain it, draft your reply, and connect a local lawyer for a fixed fee.",
    type: "website",
    locale: "en_IN",
    siteName: "LawSimple"
  },
  twitter: {
    card: "summary_large_image",
    title: "LawSimple — कानूनी नोटिस, अब अपनी भाषा में।",
    description:
      "Forward any legal notice on WhatsApp. Plain-language reply in 13 Indian languages."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#f4ecd8",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${notoSerifDevanagari.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
