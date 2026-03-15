"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Twitter, Github, ArrowRight, Mail, Heart } from "lucide-react";

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "How it Works", href: "#how-it-works" },
    // { label: "Pricing", href: "#pricing" },
    // { label: "Changelog", href: "#" },
    // { label: "Roadmap", href: "#" },
    { label: "Download", href: process.env.EXTENSION_LINK || "#" },
  ],
  support: [
    { label: "Help Center", href: "#" },
    { label: "FAQ", href: "#faq" },
    { label: "Community", href: "#" },
    { label: "Status Page", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    // { label: "Contact Us", href: "#" },
  ],
};

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/fabwaseem/automate-facebook-extension",
    label: "Extension GitHub",
  },
  {
    icon: Github,
    href: "https://github.com/fabwaseem/automate-facebook-web",
    label: "Web GitHub",
  },
  {
    icon: Github,
    href: "https://github.com/fabwaseem",
    label: "Developer GitHub",
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      {/* CTA Section */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative max-w-4xl mx-auto text-center"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-linear-to-r from-primary/10 via-accent/10 to-primary/10 blur-3xl rounded-full opacity-40" />

            <div className="relative glass rounded-3xl border border-white/10 p-8 sm:p-12 md:p-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Ready to <span className="gradient-text">clean up</span> your
                Facebook?
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto mb-8">
                Join thousands of users who saved hours of manual work. Start
                free, no credit card required.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button variant="glow" asChild>
                  <Link
                    href={process.env.NEXT_PUBLIC_EXTENSION_LINK || "#"}
                    target="_blank"
                  >
                    Get Extension <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer links */}
      <div className="border-t border-white/5 bg-secondary/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 mb-12">
            {/* Brand */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2.5 mb-4">
                <img
                  src="/logo.png"
                  alt="Fatomate"
                  className="w-9 h-9 rounded-xl"
                />
                <span className="font-bold text-lg">Fatomate</span>
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs mb-6 leading-relaxed">
                The smartest way to manage your Facebook account. Privacy-first
                automation that runs entirely in your browser.
              </p>
              <div className="flex items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Link
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all"
                      aria-label={social.label}
                      title={social.label}
                    >
                      <Icon size={16} />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-semibold text-sm mb-4">Product</h4>
              <ul className="space-y-2.5">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold text-sm mb-4">Support</h4>
              <ul className="space-y-2.5">
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-sm mb-4">Legal</h4>
              <ul className="space-y-2.5">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Fatomate. All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                Made with <Heart size={12} className="text-primary" /> by{" "}
                <Link
                  href="https://github.com/fabwaseem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
                >
                  Waseem Anjum
                </Link>
              </p>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Link
                  href="https://github.com/fabwaseem/automate-facebook-extension"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  <Github size={12} />
                  Open Source
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
