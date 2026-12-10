"use client";

import { motion } from "framer-motion";
import { Download, HardDrive, Layers, Monitor, Tag } from "lucide-react";
import { siteConfig } from "@/config/site";

export function DownloadsSection() {
  const { featuredApp } = siteConfig;
  const isExternalUrl = featuredApp.downloadUrl.startsWith("http");

  return (
    <section
      id="downloads"
      className="relative flex min-h-screen w-full items-center justify-center px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg"
      >
        <div className="mb-8 text-center">
          <p className="text-xs font-medium tracking-widest text-cyan-400 uppercase">
            Descargas
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA] sm:text-3xl">
            Software disponible
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121216] p-7 shadow-2xl shadow-black/50 sm:p-9">
          {/* Subtle top highlight line */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"
          />

          {/* App emblem & title */}
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-cyan-400">
              <Layers className="h-7 w-7" strokeWidth={1.75} />
            </div>
            <div>
              <span className="text-xs font-medium text-[#A1A1AA]">
                {featuredApp.tagline}
              </span>
              <h3 className="mt-0.5 text-xl font-semibold tracking-tight text-[#FAFAFA] sm:text-2xl">
                {featuredApp.name}
              </h3>
            </div>
          </div>

          {/* Description */}
          <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {featuredApp.description}
          </p>

          {/* Technical metadata */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/10 pt-5 text-xs text-[#A1A1AA]">
            <div className="flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-cyan-400" />
              <span>{featuredApp.version}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Monitor className="h-3.5 w-3.5 text-cyan-400" />
              <span>{featuredApp.os}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <HardDrive className="h-3.5 w-3.5 text-cyan-400" />
              <span>{featuredApp.fileSize}</span>
            </div>
          </div>

          {/* Primary download button */}
          <div className="mt-7">
            <a
              href={featuredApp.downloadUrl}
              target={isExternalUrl ? "_blank" : undefined}
              rel={isExternalUrl ? "noopener noreferrer" : undefined}
              className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-[#09090B] shadow-lg shadow-cyan-500/15 transition-all duration-200 hover:brightness-110 active:scale-[0.99]"
            >
              <Download className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>{featuredApp.buttonLabel}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
