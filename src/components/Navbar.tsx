"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
    >
      <nav
        aria-label="Navegación principal"
        className="flex items-center justify-between rounded-full border border-white/10 bg-[#121216]/80 px-5 py-2.5 shadow-lg shadow-black/40 backdrop-blur-md"
      >
        <a
          href="#home"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-[#FAFAFA] transition-opacity hover:opacity-80"
        >
          <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-400" />
          <span>{siteConfig.brandName}</span>
        </a>

        <ul className="flex items-center gap-1 sm:gap-2">
          {siteConfig.navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:bg-white/5 hover:text-[#FAFAFA] sm:text-sm"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
