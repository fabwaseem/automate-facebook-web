"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Download,
  ShieldCheck,
  Zap,
  MousePointerClick,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(
    count,
    (v) => `${Math.round(v).toLocaleString()}${suffix}`,
  );
  const [display, setDisplay] = useState("0" + suffix);

  useEffect(() => {
    const controls = animate(count, target, { duration: 2, ease: "easeOut" });
    const unsubscribe = rounded.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [count, target, rounded]);

  return <span>{display}</span>;
}

function FloatingParticle({
  delay,
  x,
  y,
  size,
}: {
  delay: number;
  x: string;
  y: string;
  size: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full bg-primary/20"
      style={{ left: x, top: y, width: size, height: size }}
      animate={{
        y: [0, -30, 0],
        opacity: [0.2, 0.6, 0.2],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 4 + Math.random() * 2,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left - rect.width / 2) / rect.width,
        y: (e.clientY - rect.top - rect.height / 2) / rect.height,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const stats = [
    {
      icon: <Users size={16} />,
      label: "Active Users",
      value: 50000,
      suffix: "+",
    },
    {
      icon: <MousePointerClick size={16} />,
      label: "Tasks Automated",
      value: 2400000,
      suffix: "+",
    },
    {
      icon: <TrendingUp size={16} />,
      label: "Hours Saved",
      value: 180000,
      suffix: "+",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-20 pb-12 md:pt-24 md:pb-20 overflow-hidden"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-grid animate-grid-fade" />

      {/* Gradient orbs that follow cursor subtly */}
      <motion.div
        className="absolute w-150 h-150 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(30,133,255,0.15) 0%, transparent 70%)",
          left: "30%",
          top: "10%",
        }}
        animate={{
          x: mousePos.x * 30,
          y: mousePos.y * 30,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />
      <motion.div
        className="absolute w-125 h-125 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(86,164,255,0.1) 0%, transparent 70%)",
          right: "20%",
          top: "30%",
        }}
        animate={{
          x: mousePos.x * -20,
          y: mousePos.y * -20,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />
      <motion.div
        className="absolute w-100 h-100 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(149,197,255,0.12) 0%, transparent 70%)",
          left: "50%",
          bottom: "10%",
        }}
        animate={{
          x: mousePos.x * 15,
          y: mousePos.y * 15,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />

      {/* Floating particles */}
      <FloatingParticle delay={0} x="10%" y="20%" size={6} />
      <FloatingParticle delay={1} x="80%" y="15%" size={4} />
      <FloatingParticle delay={0.5} x="60%" y="70%" size={5} />
      <FloatingParticle delay={1.5} x="25%" y="60%" size={3} />
      <FloatingParticle delay={2} x="75%" y="45%" size={7} />
      <FloatingParticle delay={0.8} x="40%" y="80%" size={4} />
      <FloatingParticle delay={1.2} x="90%" y="60%" size={5} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass shimmer-border text-xs sm:text-sm font-medium text-primary mb-8"
          >
            <Sparkles size={14} className="text-accent" />
            <span>Smarter, Faster, Safer</span>
            <ArrowRight size={14} className="text-muted-foreground" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            Automate Your <br className="hidden sm:block" />
            <span className="gradient-text">Facebook</span> in
            <br className="hidden sm:block" />{" "}
            <motion.span
              className="inline-block"
              animate={{ rotate: [0, -2, 2, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
            >
              Seconds
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed px-4"
          >
            Clean up liked pages, leave groups, manage friend requests, and
            delete activity — all on autopilot. Privacy-first, runs locally in
            your browser.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 sm:mb-20 px-4"
          >
            <Button
              size="lg"
              variant="glow"
              className="h-13 px-8 text-base gap-2.5 w-full sm:w-auto cursor-pointer group"
              asChild
            >
              <Link
                href={process.env.NEXT_PUBLIC_EXTENSION_LINK || "#"}
                target="_blank"
              >
                <Download size={18} />
                Install Free Extension
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight size={16} />
                </motion.span>
              </Link>
            </Button>
            <Link href="#how-it-works" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="h-13 px-8 text-base gap-2 w-full sm:w-auto cursor-pointer"
              >
                See How it Works
              </Button>
            </Link>
          </motion.div>

          {/* Open Source Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-8"
          >
            <span>Open Source & Free Forever</span>
            <span>•</span>
            <Link
              href="https://github.com/fabwaseem/automate-facebook-extension"
              target="_blank"
              className="text-primary hover:underline inline-flex items-center gap-1"
            >
              View on GitHub
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative max-w-4xl mx-auto"
          >
            {/* Glow behind card */}
            <div className="absolute -inset-4 bg-linear-to-r from-primary/20 via-accent/10 to-primary/20 rounded-2xl blur-3xl opacity-50" />

            <div className="relative glass rounded-2xl border border-white/10 p-1.5 sm:p-2 shadow-2xl shadow-primary/10">
              <div className="bg-secondary/80 rounded-xl overflow-hidden aspect-video relative">
                {/* Top bar mockup */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-accent/60" />
                    <div className="w-3 h-3 rounded-full bg-primary/60" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="h-6 w-48 sm:w-64 bg-white/5 rounded-md flex items-center justify-center text-xs text-muted-foreground">
                      fatomate-production.up.railway.app
                    </div>
                  </div>
                </div>

                {/* Main content area */}
                <div className="p-4 sm:p-8 flex flex-col items-center justify-center min-h-50 sm:min-h-75 relative">
                  {/* Center automation widget */}
                  <motion.div
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-center"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 text-primary ring-1 ring-primary/20">
                      <Zap size={28} />
                    </div>
                    <h3 className="text-lg sm:text-2xl font-bold mb-1">
                      Automation Running
                    </h3>
                    <p className="text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6">
                      Unliking 142 pages...
                    </p>
                    <div className="w-40 sm:w-64 h-2 bg-white/5 rounded-full mx-auto overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-linear-to-r from-primary to-accent"
                        initial={{ width: "0%" }}
                        animate={{ width: "68%" }}
                        transition={{ duration: 2, delay: 0.8 }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      68% complete
                    </p>
                  </motion.div>

                  {/* Floating status cards */}
                  <motion.div
                    className="absolute top-4 left-2 sm:top-8 sm:left-6 p-3 glass rounded-lg border border-white/5 w-36 sm:w-44"
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                        <ShieldCheck size={14} />
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] sm:text-xs text-muted-foreground">
                          Privacy
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-accent">
                          Protected
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute bottom-4 right-2 sm:bottom-8 sm:right-6 p-3 glass rounded-lg border border-white/5 w-36 sm:w-44"
                    animate={{ y: [0, 8, 0] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <TrendingUp size={14} />
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] sm:text-xs text-muted-foreground">
                          Pages Cleaned
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-primary">
                          97 / 142
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mt-12 sm:mt-16 px-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3 text-center sm:text-left"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.15, duration: 0.4 }}
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
