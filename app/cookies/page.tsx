"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Cookie } from "lucide-react";

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div
        className="absolute top-[30%] right-[-15%] w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(149,197,255,0.3) 0%, transparent 70%)",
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
              <Cookie size={20} className="text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">Cookie Policy</h1>
          </div>
          <p className="text-muted-foreground text-sm mb-12 ml-[52px]">
            Last updated: February 12, 2026
          </p>

          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                1. What Are Cookies
              </h2>
              <p>
                Cookies are small text files that are stored on your device when
                you visit a website or use a web application. They are widely
                used to make websites work more efficiently, provide a better
                user experience, and supply information to site owners.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                2. How We Use Cookies
              </h2>
              <p className="mb-3">
                Fatomate uses cookies for the following purposes:
              </p>
              <div className="space-y-4">
                <div className="glass-card rounded-xl p-4">
                  <h3 className="text-foreground font-medium mb-1">
                    Essential Cookies
                  </h3>
                  <p className="text-sm">
                    Required for the Service to function properly. These cookies
                    enable core features like user authentication and session
                    management. Without these cookies, the Service cannot
                    operate as intended.
                  </p>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <h3 className="text-foreground font-medium mb-1">
                    Functional Cookies
                  </h3>
                  <p className="text-sm">
                    Used to remember your preferences and settings, such as
                    language preference and display options rather than having
                    to re-enter them each time you use the Service.
                  </p>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <h3 className="text-foreground font-medium mb-1">
                    Analytics Cookies
                  </h3>
                  <p className="text-sm">
                    Help us understand how users interact with our Service by
                    collecting and reporting information anonymously. This helps
                    us improve performance and user experience.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                3. Cookies We Use
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 pr-4 text-foreground font-medium">
                        Cookie
                      </th>
                      <th className="text-left py-3 pr-4 text-foreground font-medium">
                        Type
                      </th>
                      <th className="text-left py-3 pr-4 text-foreground font-medium">
                        Duration
                      </th>
                      <th className="text-left py-3 text-foreground font-medium">
                        Purpose
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="py-3 pr-4 font-mono text-xs text-primary">
                        session_token
                      </td>
                      <td className="py-3 pr-4">Essential</td>
                      <td className="py-3 pr-4">Session</td>
                      <td className="py-3">User authentication</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-mono text-xs text-primary">
                        user_prefs
                      </td>
                      <td className="py-3 pr-4">Functional</td>
                      <td className="py-3 pr-4">1 year</td>
                      <td className="py-3">User preferences</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-mono text-xs text-primary">
                        _analytics
                      </td>
                      <td className="py-3 pr-4">Analytics</td>
                      <td className="py-3 pr-4">2 years</td>
                      <td className="py-3">Usage statistics</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                4. Third-Party Cookies
              </h2>
              <p>
                Some cookies may be set by third-party services we use, such as
                authentication providers (e.g., Google Sign-In) and analytics
                platforms. These third parties have their own cookie policies,
                and we recommend reviewing them for more information about how
                they handle data.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                5. Managing Cookies
              </h2>
              <p className="mb-3">
                You have control over cookies and can manage them through your
                browser settings. Most browsers allow you to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>
                  View what cookies are stored and delete them individually
                </li>
                <li>Block third-party cookies</li>
                <li>Block cookies from specific sites</li>
                <li>Block all cookies</li>
                <li>Delete all cookies when you close your browser</li>
              </ul>
              <p className="mt-3">
                Please note that blocking or deleting essential cookies may
                affect the functionality of the Service and prevent you from
                using certain features.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                6. Updates to This Policy
              </h2>
              <p>
                We may update this Cookie Policy from time to time to reflect
                changes in technology, legislation, or our data practices. Any
                changes will be posted on this page with an updated effective
                date. We encourage you to review this policy periodically.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                7. Contact Us
              </h2>
              <p>
                If you have any questions about our use of cookies, please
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
