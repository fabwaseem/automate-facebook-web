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
  title: "Fatomate — Automate Your Facebook in Seconds | Free Open Source Tool",
  description:
    "Clean up liked pages, leave groups, manage friend requests, and delete activity — all on autopilot. Privacy-first browser extension that runs locally. Free and open source by Waseem Anjum.",
  keywords: [
    "facebook automation",
    "facebook cleanup tool",
    "unlike facebook pages",
    "leave facebook groups",
    "facebook activity manager",
    "facebook friend requests",
    "social media automation",
    "privacy-first facebook tool",
    "facebook bulk actions",
    "facebook management tool",
    "open source facebook automation",
    "facebook chrome extension",
    "facebook browser extension",
  ],
  authors: [{ name: "Waseem Anjum", url: "https://github.com/fabwaseem" }],
  creator: "Waseem Anjum",
  publisher: "Fatomate",
  metadataBase: new URL(
    process.env.BETTER_AUTH_URL || "https://fatomate-production.up.railway.app",
  ),
  openGraph: {
    title: "Fatomate — Automate Your Facebook in Seconds",
    description:
      "Clean up liked pages, leave groups, manage friend requests, and delete activity — all on autopilot. Privacy-first browser extension that runs locally.",
    url:
      process.env.BETTER_AUTH_URL ||
      "https://fatomate-production.up.railway.app",
    siteName: "Fatomate",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/logo.png",
        width: 500,
        height: 500,
        alt: "Fatomate - Facebook Automation Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fatomate — Automate Your Facebook in Seconds",
    description:
      "Clean up liked pages, leave groups, manage friend requests, and delete activity — all on autopilot. Privacy-first automation.",
    images: ["/logo.png"],
    creator: "@fabwaseem",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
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
