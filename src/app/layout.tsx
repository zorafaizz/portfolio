import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://itsfaiz.my.id"),
  alternates: {
    canonical: "/",
  },
  title: "Sultan Faiz Ar Rasyid // Systems Builder & TKJ Network Engineer",
  description:
    "Portfolio of Sultan Faiz Ar Rasyid. Grade 12 SMK TKJ. High-performance Minecraft server architecture (20.0 TPS), WireGuard VPN, DoH DNS, Rust systems, Node.js runtimes, autonomous LLM agents, and quantitative market telemetry.",
  keywords: [
    "Sultan Faiz Ar Rasyid",
    "zorafaiz",
    "SMK TKJ",
    "Minecraft Server Specialist",
    "WireGuard VPN",
    "Unbound DNS",
    "Systems Builder",
    "Rust",
    "Node.js",
  ],
  authors: [{ name: "Sultan Faiz Ar Rasyid" }],
  openGraph: {
    title: "Sultan Faiz Ar Rasyid // Systems Builder & TKJ Network Engineer",
    description:
      "High-performance Minecraft server architecture (20.0 TPS), WireGuard VPN, DoH DNS, Rust systems, autonomous LLM agents, and quantitative market telemetry.",
    url: "https://itsfaiz.my.id",
    siteName: "Sultan Faiz Ar Rasyid",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/bg.jpg",
        width: 1200,
        height: 630,
        alt: "Sultan Faiz Ar Rasyid",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sultan Faiz Ar Rasyid // Systems Builder & TKJ Network Engineer",
    description:
      "Grade 12 SMK TKJ | Systems Builder, 20.0 TPS Server Architecture, WireGuard & AI Agents.",
    images: ["/bg.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#101114",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isVercel = process.env.VERCEL === "1";

  return (
    <html
      lang="id"
      className={`dark ${satoshi.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#101114] text-[#DEDDD5] min-h-screen antialiased selection:bg-[#DEDDD5] selection:text-[#101114]">
        {children}
        {isVercel && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
