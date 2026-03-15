"use client";

import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";
import Script from "next/script";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Fatomate",
    applicationCategory: "BrowserExtension",
    operatingSystem: "Chrome, Firefox",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "50000",
    },
    author: {
      "@type": "Person",
      name: "Waseem Anjum",
      url: "https://github.com/fabwaseem",
    },
    description:
      "Automate Your Facebook in Seconds. Clean up liked pages, leave groups, manage friend requests, and delete activity on autopilot. Privacy-first automation that runs locally in your browser.",
    featureList: [
      "Activity Log Manager",
      "Unlike Pages in Bulk",
      "Leave Groups Automatically",
      "Manage Friend Requests",
      "Privacy-First Local Processing",
      "Lightning Fast Automation",
    ],
    screenshot: "https://fatomate-production.up.railway.app/logo.png",
    softwareVersion: "1.0.1",
    url: "https://fatomate-production.up.railway.app",
    downloadUrl:
      "https://chromewebstore.google.com/detail/fatomate/clghabkjkpncdblnobokhhhmfdidigdg",
  };

  return (
    <>
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="min-h-screen bg-background text-foreground selection:bg-primary/20 noise">
        <Navbar />
        <Hero />
        <Features />
        <HowItWorks />
        {/* <Pricing /> */}
        <FAQ />
        <Footer />
      </main>
    </>
  );
}
