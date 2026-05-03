import type { Metadata, Viewport } from "next";
import { Outfit, Fraunces } from "next/font/google";
import "./globals.css";

/** Accepts either full URLs or bare hostnames (adds https://). Avoids Invalid URL crashes on Vercel. */
function resolveMetadataBase(): URL {
  const withProtocol = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) throw new SyntaxError("empty");
    return /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed.replace(/^\/+/, "")}`;
  };

  if (process.env.NEXT_PUBLIC_SITE_URL?.trim()) {
    try {
      return new URL(withProtocol(process.env.NEXT_PUBLIC_SITE_URL));
    } catch {
      /* try fallbacks below */
    }
  }

  if (process.env.VERCEL_URL?.trim()) {
    try {
      return new URL(`https://${process.env.VERCEL_URL.trim()}`);
    } catch {
      /* fall through */
    }
  }

  return new URL("http://localhost:3000");
}

const metadataBase = resolveMetadataBase();

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nitin Jha — Portfolio",
  description:
    "Full-stack software engineer specializing in Java, Python, JavaScript, microservices, and AI-integrated enterprise applications.",
  metadataBase,
  openGraph: {
    title: "Nitin Jha — Portfolio",
    description:
      "Full-stack software engineer • Enterprise apps • Microservices • AI integration",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#06080c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
