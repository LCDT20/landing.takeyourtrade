import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "I Sell For You x Cardmarket",
  description:
    "Proposta di partnership B2B per infrastruttura logistica decentralizzata con sincronizzazione API istantanea.",
  metadataBase: new URL("https://landing.takeyourtrade.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "I Sell For You x Cardmarket",
    description:
      "Proposta di partnership B2B per infrastruttura logistica decentralizzata con sincronizzazione API istantanea.",
    url: "https://landing.takeyourtrade.com",
    siteName: "I Sell For You Vault",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "I Sell For You x Cardmarket",
    description:
      "Proposta di partnership B2B per infrastruttura logistica decentralizzata con sincronizzazione API istantanea.",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    google: "notranslate",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      translate="no"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="notranslate min-h-full flex flex-col">{children}</body>
    </html>
  );
}
