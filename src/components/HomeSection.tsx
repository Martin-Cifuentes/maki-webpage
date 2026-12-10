"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/config/site";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function HomeSection() {
  const { hero } = siteConfig;

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center px-6 pt-20 pb-16"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.div variants={itemVariants}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121216]/80 px-3.5 py-1 text-xs font-medium tracking-wide text-cyan-400">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            {hero.badge}
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="mt-7 text-4xl font-semibold tracking-tight text-[#FAFAFA] sm:text-6xl sm:leading-[1.1]"
        >
          {hero.heading}{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            {hero.headingHighlight}
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div variants={itemVariants} className="mt-10">
          <a
            href={hero.ctaHref}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#121216] px-6 py-3 text-sm font-medium text-[#FAFAFA] transition-all duration-200 hover:border-cyan-500/40 hover:bg-white/[0.04]"
          >
            <span>{hero.ctaLabel}</span>
            <ArrowDown className="h-4 w-4 text-cyan-400 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
