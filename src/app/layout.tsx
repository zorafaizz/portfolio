import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "./fonts/PlusJakartaSans-Var.woff2",
  weight: "400 800",
  variable: "--font-display",
  display: "swap",
});

const openSans = localFont({
  src: "./fonts/OpenSans-Var.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Var.woff2",
  weight: "400 600",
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
  themeColor: "#07090d",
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
      className={`dark ${plusJakartaSans.variable} ${openSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-background text-foreground min-h-screen antialiased selection:bg-sky-500/25 selection:text-slate-100">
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
