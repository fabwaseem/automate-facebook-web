"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Is this extension safe to use?",
    answer:
      "Yes, absolutely. The extension runs entirely locally on your browser. Your credentials and data never leave your device. We use the official session cookies to perform actions on your behalf, just as if you were clicking manually.",
  },
  {
    question: "Will Facebook ban my account?",
    answer:
      "We have built-in safety limits and randomized delays to mimic human behavior. However, automating any social media platform carries some inherent risk. We recommend using the default 'Safe Mode' settings to stay well within Facebook's rate limits.",
  },
  {
    question: "Which browsers are supported?",
    answer:
      "Currently, we are optimized for Chrome and Chromium-based browsers like Edge and Brave. A Firefox version is on our roadmap. Safari support is being explored.",
  },
  {
    question: "How do I cancel my subscription?",
    answer:
      "You can manage your subscription directly from the extension settings or by logging into your account on this website. Cancel anytime — no questions asked, no hidden fees.",
  },
  {
    question: "Does it work with Facebook business pages?",
    answer:
      "The extension is designed for personal Facebook accounts. Business page management features are available in the Team plan with additional admin controls and safety checks.",
  },
  {
    question: "Is my data shared with third parties?",
    answer:
      "Never. We are privacy-first by design. All automation runs locally in your browser. We don't collect, store, or share any of your Facebook data. The extension doesn't even have a backend server for user data.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs sm:text-sm font-medium text-primary mb-6">
            <HelpCircle size={14} />
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Got <span className="gradient-text">questions?</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            Everything you need to know about FB Automator.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-5 sm:p-6 rounded-2xl bg-secondary/40 border border-white/5 hover:border-white/10 transition-all duration-300 hover:bg-secondary/60 group"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-base sm:text-lg font-semibold pr-4">
                    {faq.question}
                  </h3>
                  <div className="shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary transition-transform duration-300">
                    <AnimatePresence mode="wait" initial={false}>
                      {openIndex === index ? (
                        <motion.div
                          key="minus"
                          initial={{ rotate: -90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: 90, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Minus size={16} />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="plus"
                          initial={{ rotate: 90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: -90, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Plus size={16} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-4 border-t border-white/5 mt-4">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
