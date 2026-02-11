"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Download,
  Fingerprint,
  MousePointerClick,
  Rocket,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: Download,
    number: "01",
    title: "Install the Extension",
    description:
      "Add FB Automator to Chrome in one click from the Web Store. No account needed.",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    icon: Fingerprint,
    number: "02",
    title: "Connect Securely",
    description:
      "The extension syncs with your active Facebook session. No passwords stored.",
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
  },
  {
    icon: MousePointerClick,
    number: "03",
    title: "Pick Your Tools",
    description:
      "Choose from page unliker, group leaver, activity cleaner, and more.",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Watch the Magic",
    description:
      "Sit back as automation runs safely in the background with real-time progress.",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
  },
];

const taskMockData = [
  { label: "Unlike 'Random Meme Page'", status: "done" },
  { label: "Unlike 'Old News Site'", status: "done" },
  { label: "Unlike 'Product Brand'", status: "running" },
  { label: "Left 'Spam Group #12'", status: "pending" },
  { label: "Removed search 'old query'", status: "pending" },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs sm:text-sm font-medium text-primary mb-6">
            <Rocket size={14} />
            How It Works
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Simple setup. <span className="gradient-text">Powerful</span>{" "}
            results.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            No technical skills required. Get started in under 60 seconds.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.5 }}
                  className="group"
                >
                  <div className="flex gap-4 sm:gap-5 items-start p-4 sm:p-5 rounded-2xl hover:bg-secondary/40 transition-all duration-300 border border-transparent hover:border-white/5">
                    {/* Step indicator */}
                    <div className="flex flex-col items-center gap-2 shrink-0">
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${step.bgColor} ${step.borderColor} border flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon size={22} className={step.color} />
                      </div>
                      {index < steps.length - 1 && (
                        <div className="w-px h-6 bg-white/10 hidden sm:block" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pt-1">
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="text-xs font-mono text-muted-foreground">
                          {step.number}
                        </span>
                        <h3 className="text-lg sm:text-xl font-semibold">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="pl-4 sm:pl-5 pt-2"
            >
              <Link href="/auth">
                <Button
                  variant="glow"
                  size="lg"
                  className="h-12 px-8 gap-2 cursor-pointer"
                >
                  Start Automating Now
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Live preview mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-8 bg-linear-to-r from-primary/15 via-accent/10 to-pink-500/15 blur-3xl rounded-full opacity-40" />

            <div className="relative glass border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                    <Rocket size={16} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">
                      Automation Queue
                    </div>
                    <div className="text-xs text-muted-foreground">
                      3 of 5 tasks complete
                    </div>
                  </div>
                </div>
                <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                  Running
                </div>
              </div>

              {/* Task list */}
              <div className="space-y-3">
                {taskMockData.map((task, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-background/50 border border-white/5"
                  >
                    {task.status === "done" ? (
                      <CheckCircle2
                        size={16}
                        className="text-emerald-400 shrink-0"
                      />
                    ) : task.status === "running" ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      >
                        <Loader2 size={16} className="text-primary shrink-0" />
                      </motion.div>
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-white/20 shrink-0" />
                    )}
                    <span
                      className={`text-sm flex-1 ${
                        task.status === "done"
                          ? "text-muted-foreground line-through"
                          : task.status === "running"
                            ? "text-foreground"
                            : "text-muted-foreground"
                      }`}
                    >
                      {task.label}
                    </span>
                    {task.status === "running" && (
                      <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          animate={{ width: ["30%", "80%", "30%"] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Bottom progress */}
              <div className="mt-6 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                  <span>Overall Progress</span>
                  <span>60%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-linear-to-r from-primary to-accent rounded-full"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "60%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
