import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fatomate — Automate Your Facebook in Seconds",
  description:
    "Clean up liked pages, leave groups, manage friend requests, and delete activity — all on autopilot. Privacy-first browser extension that runs locally.",
  metadataBase: new URL(
    process.env.BETTER_AUTH_URL || "https://fatomate-production.up.railway.app",
  ),
  openGraph: {
    title: "Fatomate — Automate Your Facebook in Seconds",
    description:
      "Clean up liked pages, leave groups, manage friend requests, and delete activity — all on autopilot. Privacy-first browser extension.",
    url:
      process.env.BETTER_AUTH_URL ||
      "https://fatomate-production.up.railway.app",
    siteName: "Fatomate",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 500,
        height: 500,
        alt: "Fatomate Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fatomate — Automate Your Facebook in Seconds",
    description:
      "Clean up liked pages, leave groups, manage friend requests, and delete activity — all on autopilot.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
