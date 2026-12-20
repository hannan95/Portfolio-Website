import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const title = "Hannan Abdullah — Web Developer in Sharjah, UAE";
const description =
  "Hannan Abdullah is a self-taught web developer in Sharjah, UAE. I build fast, polished websites and online stores that help businesses win clients.";

// Vercel exposes the deployment URL automatically. Set NEXT_PUBLIC_SITE_URL
// to use a custom domain for canonical and social share links.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000")
).replace(/\/$/, "");

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Hannan Abdullah — web developer in Sharjah, UAE. Websites that win you clients.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Hannan Abdullah",
    "web developer Sharjah",
    "freelance web developer UAE",
    "Next.js developer",
    "website designer Sharjah",
    "online store developer",
  ],
  authors: [{ name: "Hannan Abdullah", url: "https://github.com/hannan95" }],
  creator: "Hannan Abdullah",
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: "Hannan Abdullah",
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#07101f",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
