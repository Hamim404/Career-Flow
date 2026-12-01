"use client";

import { useEffect } from "react";
import { CircleCheck, CircleXmark, Xmark } from "@gravity-ui/icons";
import { motion, AnimatePresence } from "framer-motion";

export function GlassToast({ toast, onClose, duration = 4000 }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [toast, duration, onClose]);

  const isError = toast?.type === "error";

  return (
    <div className="pointer-events-none fixed top-24 right-4 z-[100] flex w-full max-w-sm justify-end sm:right-6">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.title + toast.message}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto relative flex w-full items-start gap-3.5 overflow-hidden rounded-2xl border p-4 shadow-[0_20px_60px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl ${
              isError
                ? "border-rose-500/35 bg-[#160D12]/90"
                : "border-emerald-500/35 bg-[#0D1614]/90"
            }`}
          >
            {/* Top Glow Accent */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent to-transparent ${
                isError ? "via-rose-400/80" : "via-emerald-400/80"
              }`}
            />

            {/* Status Icon */}
            <span
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                isError
                  ? "border-rose-500/30 bg-rose-500/15 text-rose-400"
                  : "border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
              }`}
            >
              {isError ? (
                <CircleXmark className="h-4 w-4" />
              ) : (
                <CircleCheck className="h-4 w-4" />
              )}
            </span>

            {/* Text */}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-white">
                {toast.title}
              </div>
              {toast.message && (
                <p className="mt-0.5 text-xs leading-relaxed text-zinc-300">
                  {toast.message}
                </p>
              )}
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            >
              <Xmark className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
