"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div
        className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(86,164,255,0.3) 0%, transparent 70%)",
        }}
      />

      {/* Header */}
      <div className="relative z-10 border-b border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Fatomate"
                className="w-9 h-9 rounded-xl"
              />
              <span className="font-bold text-lg">Fatomate</span>
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft
                size={16}
                className="transition-transform group-hover:-translate-x-1"
              />
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          {/* Title */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center ring-1 ring-accent/20">
              <FileText size={20} className="text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">Terms of Service</h1>
          </div>
          <p className="text-muted-foreground text-sm mb-12 ml-[52px]">
            Last updated: February 12, 2026
          </p>

          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using Fatomate (&quot;the Service&quot;), you
                agree to be bound by these Terms of Service. If you do not agree
                to these terms, you may not use the Service. We reserve the
                right to modify these terms at any time, and your continued use
                constitutes acceptance.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                2. Description of Service
              </h2>
              <p>
                Fatomate is a browser extension that provides automation tools
                for managing Facebook accounts, including but not limited to
                bulk actions such as unfriending, unliking pages, leaving
                groups, and cleaning activity logs. The Service is provided
                &quot;as-is&quot; and may be updated or modified at our
                discretion.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                3. User Responsibilities
              </h2>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>You must be at least 18 years old to use the Service.</li>
                <li>
                  You are responsible for maintaining the confidentiality of
                  your account credentials.
                </li>
                <li>
                  You agree to use the Service in compliance with all applicable
                  laws and Facebook&apos;s Terms of Service.
                </li>
                <li>
                  You shall not use the Service for any illegal, harmful, or
                  abusive purpose.
                </li>
                <li>
                  You are solely responsible for all activities that occur under
                  your account.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                4. Acceptable Use
              </h2>
              <p className="mb-3">You agree not to:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>
                  Use the Service to spam, harass, or engage in any form of
                  abuse
                </li>
                <li>
                  Attempt to reverse engineer, decompile, or disassemble the
                  extension
                </li>
                <li>
                  Use automated scripts or bots to interact with the Service
                  beyond its intended functionality
                </li>
                <li>
                  Resell, redistribute, or sublicense the Service without
                  express permission
                </li>
                <li>
                  Interfere with or disrupt the integrity or performance of the
                  Service
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                5. Intellectual Property
              </h2>
              <p>
                All content, features, and functionality of the Service,
                including but not limited to text, graphics, logos, and
                software, are the exclusive property of Fatomate and are
                protected by copyright, trademark, and other intellectual
                property laws. You may not reproduce, distribute, or create
                derivative works without our prior written consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                6. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by law, Fatomate shall not be
                liable for any indirect, incidental, special, consequential, or
                punitive damages arising out of or related to your use of the
                Service. This includes, but is not limited to, loss of data,
                account restrictions imposed by Facebook, or any other damages
                resulting from automation actions performed through the Service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                7. Disclaimer of Warranties
              </h2>
              <p>
                The Service is provided on an &quot;as-is&quot; and
                &quot;as-available&quot; basis without warranties of any kind,
                either express or implied. We do not warrant that the Service
                will be uninterrupted, error-free, or free of harmful
                components. We make no guarantees regarding the results obtained
                from using the Service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                8. Termination
              </h2>
              <p>
                We reserve the right to suspend or terminate your access to the
                Service at any time, with or without cause or notice. Upon
                termination, your right to use the Service will immediately
                cease. Provisions that by their nature should survive
                termination shall remain in effect.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                9. Governing Law
              </h2>
              <p>
                These Terms shall be governed by and construed in accordance
                with applicable laws, without regard to conflict of law
                principles. Any disputes arising from these Terms or the Service
                shall be resolved through binding arbitration.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                10. Contact Us
              </h2>
              <p>
                If you have any questions about these Terms of Service, please
                contact us at{" "}
                <a
                  href="mailto:waseemaofficial@gmail.com"
                  className="text-primary hover:text-primary/80 transition-colors underline underline-offset-2"
                >
                  waseemaofficial@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
