"use client";

import { motion } from "framer-motion";

export default function GlobalLoading() {
  return (
    <div className="relative flex min-h-[75vh] w-full flex-col items-center justify-center overflow-hidden bg-[#07070A] px-4 text-white">
      {/* Ambient Aurora Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/20 blur-[110px]"
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Orbital Spinner */}
        <div className="relative flex h-16 w-16 items-center justify-center">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.25, ease: "linear" }}
            className="absolute inset-0 rounded-2xl border-2 border-indigo-500/20 border-t-indigo-400 border-r-violet-400 shadow-[0_0_25px_rgba(99,102,241,0.35)]"
          />
          <motion.span
            animate={{ scale: [0.9, 1.08, 0.9] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#101119]/90 backdrop-blur-xl"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-400 to-amber-400" />
          </motion.span>
        </div>

        {/* Frosted Status Pill */}
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-xl">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-400" />
          <span>Loading CareerFlow workspace...</span>
        </div>
      </div>
    </div>
  );
}
