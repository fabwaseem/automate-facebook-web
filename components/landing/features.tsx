"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ThumbsDown,
  LogOut,
  Users,
  Shield,
  Zap,
  Clock,
  Settings,
} from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: Activity,
    title: "Activity Log Manager",
    description:
      "View, filter, and bulk-delete your Facebook activity history with pinpoint control.",
    color: "from-blue-500 to-cyan-400",
    bgColor: "bg-blue-500/10",
    textColor: "text-blue-400",
  },
  {
    icon: ThumbsDown,
    title: "Unlike Pages",
    description:
      "Mass unlike pages cluttering your feed. Clean hundreds of pages in minutes.",
    color: "from-rose-500 to-pink-400",
    bgColor: "bg-rose-500/10",
    textColor: "text-rose-400",
  },
  {
    icon: LogOut,
    title: "Leave Groups",
    description:
      "Identify and leave inactive or spammy groups automatically in bulk.",
    color: "from-orange-500 to-amber-400",
    bgColor: "bg-orange-500/10",
    textColor: "text-orange-400",
  },
  {
    icon: Users,
    title: "Friend Requests",
    description:
      "Manage incoming and outgoing friend requests with bulk accept or decline.",
    color: "from-emerald-500 to-green-400",
    bgColor: "bg-emerald-500/10",
    textColor: "text-emerald-400",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "Everything runs locally in your browser. Your data and credentials never leave your device.",
    color: "from-violet-500 to-purple-400",
    bgColor: "bg-violet-500/10",
    textColor: "text-violet-400",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Execute background automations without interrupting your browsing session.",
    color: "from-yellow-500 to-amber-300",
    bgColor: "bg-yellow-500/10",
    textColor: "text-yellow-400",
  },
  {
    icon: Clock,
    title: "Save Hours",
    description:
      "What takes hours of manual clicking happens in minutes with smart batching.",
    color: "from-cyan-500 to-teal-400",
    bgColor: "bg-cyan-500/10",
    textColor: "text-cyan-400",
  },
  {
    icon: Settings,
    title: "Fully Customizable",
    description:
      "Configure speed limits, filters, and safety settings to match your comfort level.",
    color: "from-slate-400 to-gray-300",
    bgColor: "bg-slate-500/10",
    textColor: "text-slate-400",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="features" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-background via-secondary/30 to-background" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs sm:text-sm font-medium text-primary mb-6"
          >
            <Zap size={14} />
            Powerful Features
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Everything to <span className="gradient-text">manage</span>
            <br className="hidden sm:block" /> your digital life
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            Powerful tools designed to give you back control over your Facebook
            footprint.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative"
              >
                <div className="relative h-full p-6 rounded-2xl bg-secondary/40 border border-white/5 hover:border-white/10 transition-all duration-300 hover:bg-secondary/60 overflow-hidden">
                  {/* Hover glow */}
                  <motion.div
                    className={`absolute -inset-px rounded-2xl bg-linear-to-br ${feature.color} opacity-0 blur-xl transition-opacity duration-500`}
                    animate={{ opacity: hoveredIndex === index ? 0.1 : 0 }}
                  />

                  <div className="relative z-10">
                    <div
                      className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon size={22} className={feature.textColor} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
