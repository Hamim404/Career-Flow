"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { Compass, Magnifier, House } from "@gravity-ui/icons";
import { motion } from "framer-motion";

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-[82vh] w-full items-center justify-center overflow-hidden bg-[#07070A] px-4 py-20 text-white">
      {/* Ambient Aurora & Architectural Micro-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-indigo-600/20 via-violet-600/15 to-sky-500/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black_30%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0F1017]/80 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl sm:p-12"
      >
        {/* Top Specular Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-14 top-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-400/80 to-transparent"
        />

        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-300">
          <Compass className="h-3.5 w-3.5" />
          <span>Page Not Found</span>
        </div>

        {/* Gradient 404 Display */}
        <div className="mt-4 bg-gradient-to-b from-white via-indigo-200 to-indigo-500/60 bg-clip-text text-7xl font-extrabold tracking-tight text-transparent tabular-nums sm:text-8xl">
          404
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          This role or page has moved on
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
          The link you followed may be broken, expired, or the position has
          already been filled. Explore thousands of active roles instead.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Button
            as={Link}
            href="/jobs"
            className="h-11 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-6 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition hover:brightness-110"
          >
            <Magnifier className="mr-2 h-4 w-4" />
            <span>Browse Open Jobs</span>
          </Button>

          <Button
            as={Link}
            href="/"
            className="h-11 rounded-xl border border-white/12 bg-white/[0.04] px-6 text-sm font-semibold text-zinc-200 backdrop-blur-md transition hover:bg-white/[0.08] hover:text-white"
          >
            <House className="mr-2 h-4 w-4" />
            <span>Return Home</span>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
