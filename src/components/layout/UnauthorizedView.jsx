"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  ArrowLeft,
  ArrowRight,
  ShieldExclamation,
  Person,
} from "@gravity-ui/icons";
import { motion } from "framer-motion";
import { CareerFlowLogo } from "@/components/shared/CareerFlowLogo";

function getDashboardPath(role) {
  const normalized = String(role || "").toLowerCase();
  if (normalized === "seeker") return "/dashboard/seeker";
  if (normalized === "recruiter") return "/dashboard/recruiter";
  if (normalized === "admin") return "/dashboard/admin";
  return "/dashboard";
}

export default function UnauthorizedView({ user }) {
  const router = useRouter();
  const dashboardHref = getDashboardPath(user?.role);

  return (
    <div className="relative -mt-[84px] flex min-h-screen items-center justify-center overflow-hidden bg-[#07070A] px-4 pt-32 pb-20 text-white sm:px-6 lg:px-8">
      {/* Ambient Amber & Indigo Aurora Glow */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="pointer-events-none absolute top-1/3 left-1/2 h-[440px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-amber-500/15 via-rose-500/10 to-indigo-600/20 blur-[130px]"
      />

      {/* Subtle Architectural Micro-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_40%,black_30%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Frosted Glass Access Restricted Card */}
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/[0.11] bg-[#0F1017]/85 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl sm:p-10"
      >
        {/* Top Specular Amber-Rose Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/75 to-transparent"
        />

        {/* Header */}
        <div className="flex items-center justify-between">
          <CareerFlowLogo size="sm" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-300 uppercase">
            <ShieldExclamation className="h-3.5 w-3.5" />
            <span>403 · Restricted</span>
          </span>
        </div>

        {/* Center Lock Emblem & Copy */}
        <div className="mt-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 22,
              delay: 0.12,
            }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/35 bg-gradient-to-b from-amber-500/20 to-rose-500/10 text-amber-300 shadow-[0_0_32px_rgba(245,158,11,0.22)]"
          >
            <Lock className="h-8 w-8" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Access Denied
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.26 }}
            className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400"
          >
            You don&apos;t have permission to view this workspace area. It is
            restricted to accounts with a different workspace role.
          </motion.p>
        </div>

        {/* Signed-in Account Context Box */}
        {user ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.32 }}
            className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-xs"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-zinc-500">
                <Person className="h-3.5 w-3.5 text-indigo-400" />
                <span>Signed in as</span>
              </span>
              <span className="truncate font-medium text-zinc-200">
                {user.email}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-2.5">
              <span className="text-zinc-500">Active Role</span>
              <span className="rounded-md border border-indigo-400/25 bg-indigo-500/15 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-indigo-300 uppercase">
                {user.role || "Member"}
              </span>
            </div>
          </motion.div>
        ) : null}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.38 }}
          className="mt-7 flex flex-col gap-3 sm:flex-row"
        >
          {user ? (
            <Link
              href={dashboardHref}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition hover:brightness-110"
            >
              <span>Go to My Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <Link
              href="/auth/signin"
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition hover:brightness-110"
            >
              <span>Sign In with Authorized Account</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => router.back()}
            className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.08]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Go Back</span>
          </button>
        </motion.div>

        {/* Secondary Home Link */}
        <div className="mt-5 border-t border-white/[0.06] pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-zinc-500 transition hover:text-zinc-300"
          >
            Return to CareerFlow Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}