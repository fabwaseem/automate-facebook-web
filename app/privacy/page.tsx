"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div
        className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(30,133,255,0.4) 0%, transparent 70%)",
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
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center ring-1 ring-primary/20">
              <ShieldCheck size={20} className="text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-muted-foreground text-sm mb-12 ml-[52px]">
            Last updated: February 12, 2026
          </p>

          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                1. Introduction
              </h2>
              <p>
                Welcome to Fatomate (&quot;we,&quot; &quot;our,&quot; or
                &quot;us&quot;). We are committed to protecting your privacy and
                personal information. This Privacy Policy explains how we
                collect, use, disclose, and safeguard your information when you
                use our browser extension and related services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                2. Information We Collect
              </h2>
              <p className="mb-3">
                We may collect the following types of information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>
                  <span className="text-foreground font-medium">
                    Account Information:
                  </span>{" "}
                  Email address and authentication data when you create an
                  account.
                </li>
                <li>
                  <span className="text-foreground font-medium">
                    Usage Data:
                  </span>{" "}
                  Information about how you use our extension, including
                  automation tasks executed and feature usage patterns.
                </li>
                <li>
                  <span className="text-foreground font-medium">
                    Device Information:
                  </span>{" "}
                  Browser type, operating system, and device identifiers for
                  compatibility purposes.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                3. How We Use Your Information
              </h2>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>To provide and maintain our services</li>
                <li>To authenticate your identity and manage your account</li>
                <li>
                  To improve, personalize, and expand our extension features
                </li>
                <li>To communicate with you about updates or support</li>
                <li>
                  To detect, prevent, and address technical issues or abuse
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                4. Data Security
              </h2>
              <p>
                We implement industry-standard security measures to protect your
                personal information. All data is encrypted in transit using TLS
                and at rest using AES-256 encryption. However, no method of
                transmission over the Internet is 100% secure, and we cannot
                guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                5. Third-Party Services
              </h2>
              <p>
                We may use third-party services for authentication (such as
                Google Sign-In). These services have their own privacy policies,
                and we encourage you to review them. We do not sell, trade, or
                otherwise transfer your personal information to outside parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                6. Data Retention
              </h2>
              <p>
                We retain your personal information only for as long as
                necessary to fulfil the purposes outlined in this policy, unless
                a longer retention period is required by law. You may request
                deletion of your account and associated data at any time.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                7. Your Rights
              </h2>
              <p className="mb-3">
                Depending on your jurisdiction, you may have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Access and receive a copy of your personal data</li>
                <li>Rectify or update inaccurate data</li>
                <li>Request deletion of your personal data</li>
                <li>Object to or restrict processing of your data</li>
                <li>Data portability</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                8. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. We will
                notify you of any changes by posting the new policy on this page
                and updating the &quot;Last updated&quot; date. Your continued
                use of the service after changes constitutes acceptance of the
                updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                9. Contact Us
              </h2>
              <p>
                If you have any questions about this Privacy Policy, please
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
