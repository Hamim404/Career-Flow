"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { TriangleExclamation, ArrowRotateLeft, House } from "@gravity-ui/icons";
import { motion } from "framer-motion";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error("CareerFlow Route Error:", error);
  }, [error]);

  return (
    <div className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-[#07070A] px-4 py-20 text-white">
      {/* Subtle Rose & Indigo Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-rose-600/15 via-indigo-600/15 to-transparent blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0F1017]/80 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl sm:p-10"
      >
        {/* Top Rose Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-14 top-0 h-[1px] bg-gradient-to-r from-transparent via-rose-400/70 to-transparent"
        />

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/15 text-rose-400 shadow-[0_0_25px_rgba(244,63,94,0.25)]">
          <TriangleExclamation className="h-7 w-7" />
        </div>

        <span className="mt-5 inline-block rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-rose-300 uppercase">
          Unexpected Error
        </span>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Something went off track
        </h1>

        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400">
          {error?.message ||
            "We ran into an unexpected issue while loading this page. Try refreshing the view or return home."}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            type="button"
            onClick={() => reset()}
            className="h-11 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-6 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition hover:brightness-110"
          >
            <ArrowRotateLeft className="mr-2 h-4 w-4" />
            <span>Try Again</span>
          </Button>

          <Button
            as={Link}
            href="/"
            className="h-11 rounded-xl border border-white/12 bg-white/[0.04] px-6 text-sm font-semibold text-zinc-200 backdrop-blur-md transition hover:bg-white/[0.08] hover:text-white"
          >
            <House className="mr-2 h-4 w-4" />
            <span>Back to Home</span>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
