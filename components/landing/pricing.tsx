"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Crown, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const plans = [
  {
    name: "Free",
    description: "Perfect for trying out the basics",
    price: { monthly: "$0", yearly: "$0" },
    period: "forever",
    icon: Zap,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-white/5",
    features: [
      "Unlike up to 50 pages/day",
      "Leave up to 10 groups/day",
      "Basic activity log viewer",
      "Manual speed control",
      "Community support",
    ],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Pro",
    description: "For power users who want full control",
    price: { monthly: "$9", yearly: "$79" },
    period: "/month",
    icon: Crown,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30",
    features: [
      "Unlimited page unlikes",
      "Unlimited group leaves",
      "Full activity log manager",
      "Bulk friend request management",
      "Advanced speed & safety controls",
      "Background tab automation",
      "Export activity reports",
      "Priority email support",
    ],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Team",
    description: "For agencies & social media managers",
    price: { monthly: "$29", yearly: "$249" },
    period: "/month",
    icon: Sparkles,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
    features: [
      "Everything in Pro",
      "Manage up to 10 accounts",
      "Team dashboard",
      "Scheduled automations",
      "API access",
      "Custom automation workflows",
      "Dedicated account manager",
      "SLA & uptime guarantee",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-background via-secondary/20 to-background" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs sm:text-sm font-medium text-primary mb-6">
            <Sparkles size={14} />
            Simple Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Choose your <span className="gradient-text">plan</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Start free, upgrade when you need more power. Cancel anytime.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-4">
            <span
              className={`text-sm font-medium transition-colors ${
                !isYearly ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                isYearly ? "bg-primary" : "bg-muted"
              }`}
            >
              <motion.div
                className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white"
                animate={{ x: isYearly ? 28 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${
                isYearly ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Yearly
            </span>
            {isYearly && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium"
              >
                Save 27%
              </motion.span>
            )}
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`relative group ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
              >
                {/* Popular glow */}
                {plan.popular && (
                  <div className="absolute -inset-px rounded-2xl bg-linear-to-b from-primary/50 via-primary/20 to-transparent blur-sm" />
                )}

                <div
                  className={`relative h-full flex flex-col p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                    plan.popular
                      ? "bg-secondary/60 border-primary/30 shadow-lg shadow-primary/10"
                      : "bg-secondary/40 border-white/5 hover:border-white/10"
                  }`}
                >
                  {/* Popular badge */}
                  {plan.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                      Most Popular
                    </div>
                  )}

                  {/* Plan header */}
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl ${plan.bgColor} flex items-center justify-center`}
                      >
                        <Icon size={20} className={plan.color} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <motion.span
                        key={isYearly ? "yearly" : "monthly"}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl sm:text-5xl font-bold"
                      >
                        {isYearly ? plan.price.yearly : plan.price.monthly}
                      </motion.span>
                      <span className="text-muted-foreground text-sm">
                        {plan.name === "Free"
                          ? "forever"
                          : isYearly
                            ? "/year"
                            : "/month"}
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        className="flex items-start gap-3 text-sm"
                      >
                        <Check
                          size={16}
                          className={`shrink-0 mt-0.5 ${
                            plan.popular
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        />
                        <span className="text-muted-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link href="/auth" className="w-full">
                    <Button
                      variant={plan.popular ? "glow" : "outline"}
                      size="lg"
                      className="w-full h-12 gap-2 cursor-pointer"
                    >
                      {plan.cta}
                      <ArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
          All plans include a 14-day money-back guarantee. No questions asked.
        </motion.p>
      </div>
    </section>
  );
}
