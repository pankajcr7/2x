import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-noto-devanagari",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lawsimple.ai"),
  title: {
    default:
      "LawSimple AI — Understand any legal notice in your own language",
    template: "%s · LawSimple AI"
  },
  description:
    "Upload any legal notice or describe your problem in Hindi, Tamil, Bengali, or 10+ Indian languages. Get a clear explanation, ready-to-use reply, and a verified local lawyer — starting at ₹299/month.",
  keywords: [
    "legal notice",
    "GST notice",
    "rental agreement",
    "Indian legal AI",
    "lawyer India",
    "vernacular legal help",
    "DPDP",
    "MSME compliance"
  ],
  authors: [{ name: "LawSimple AI" }],
  openGraph: {
    title: "LawSimple AI — Legal help in your own language",
    description:
      "Got a scary legal notice? Upload it and get a plain-language explanation, a reply letter, and a verified local lawyer — in your mother tongue.",
    type: "website",
    locale: "en_IN",
    siteName: "LawSimple AI"
  },
  twitter: {
    card: "summary_large_image",
    title: "LawSimple AI — Legal help in your own language",
    description:
      "Plain-language legal help in 10+ Indian languages. Built for shopkeepers, freelancers and families."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#047857",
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
      className={`${inter.variable} ${notoDevanagari.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
