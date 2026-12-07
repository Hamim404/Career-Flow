"use client";

import Link from "next/link";
import {
  CircleCheck,
  Sparkles,
  ArrowRight,
  CreditCard,
  ShieldCheck,
  Briefcase,
  Receipt,
} from "@gravity-ui/icons";
import { motion } from "framer-motion";
import { CareerFlowLogo } from "@/components/shared/CareerFlowLogo";

const UNLOCKED_PERKS = [
  "Instant access to all Pro & Growth workspace capabilities",
  "Priority placement across verified hiring teams & searches",
  "Automated digital receipt sent to your registered email",
];

function formatAmount(amountTotal, currency = "usd") {
  if (typeof amountTotal !== "number") return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amountTotal / 100);
}

export default function CheckoutSuccessView({
  customerEmail,
  customerName,
  amountTotal,
  currency = "usd",
  planLabel = "CareerFlow Pro / Growth",
}) {
  const formattedAmount = formatAmount(amountTotal, currency);

  return (
    <div className="relative -mt-[84px] flex min-h-screen items-center justify-center overflow-hidden bg-[#07070A] px-4 pt-32 pb-20 text-white sm:px-6 lg:px-8">
      {/* Gentle Calming Emerald & Indigo Aurora Glow */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute top-1/3 left-1/2 h-[480px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-emerald-500/20 via-indigo-600/20 to-violet-500/15 blur-[130px]"
      />

      {/* Subtle Architectural Micro-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_40%,black_30%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Main Frosted Glass Confirmation Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0F1017]/80 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl sm:p-10"
      >
        {/* Top Specular Emerald-Indigo Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent"
        />

        {/* Brand Header */}
        <div className="flex items-center justify-between">
          <CareerFlowLogo size="sm" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Payment Confirmed</span>
          </span>
        </div>

        {/* Animated Success Checkmark Emblem */}
        <div className="mt-8 flex flex-col items-center text-center">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <motion.span
              animate={{ scale: [1, 1.22, 1], opacity: [0.45, 0.15, 0.45] }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full bg-emerald-400/25 blur-md"
            />
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 20,
                delay: 0.15,
              }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-gradient-to-b from-emerald-500/25 to-emerald-600/10 text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
            >
              <CircleCheck className="h-9 w-9" />
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            You&apos;re all set! Welcome to Pro
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400"
          >
            Thank you for upgrading your CareerFlow workspace
            {customerName ? `, ${customerName}` : ""}. Your membership is active
            immediately—take a breath and explore your unlocked tools.
          </motion.p>
        </div>

        {/* Clean Glass Summary Box */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.38 }}
          className="mt-7 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5"
        >
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5 text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-zinc-200">
              <Receipt className="h-4 w-4 text-indigo-400" />
              <span>Subscription Summary</span>
            </span>
            <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
              Active Now
            </span>
          </div>

          <div className="mt-3.5 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-zinc-500">Membership Tier</span>
              <span className="font-semibold text-white">{planLabel}</span>
            </div>
            {formattedAmount && (
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Amount Paid</span>
                <span className="font-semibold text-white tabular-nums">
                  {formattedAmount}
                </span>
              </div>
            )}
            {customerEmail && (
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Receipt Sent To</span>
                <span className="font-medium text-zinc-300">
                  {customerEmail}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-zinc-500">Billing Status</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
                <CreditCard className="h-3.5 w-3.5" />
                <span>Paid &amp; Verified</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-500">Next Renewal</span>
              <span className="font-medium text-zinc-300">
                Automatic · Cancel anytime in 1 click
              </span>
            </div>
          </div>
        </motion.div>

        {/* Unlocked Comfort Perks List */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-6 space-y-2.5"
        >
          {UNLOCKED_PERKS.map((perk) => (
            <li
              key={perk}
              className="flex items-center gap-2.5 text-xs text-zinc-300"
            >
              <CircleCheck className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{perk}</span>
            </li>
          ))}
        </motion.ul>

        {/* Primary & Secondary Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.52 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Link
            href="/dashboard"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-6 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110"
          >
            <span>Go to My Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/jobs"
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 text-xs font-semibold text-zinc-200 backdrop-blur-md transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            <Briefcase className="h-4 w-4 text-indigo-400" />
            <span>Explore Roles</span>
          </Link>
        </motion.div>

        {/* Reassuring Footer Note */}
        <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/[0.06] pt-5 text-[11px] text-zinc-500">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span>
            Protected by 256-bit encrypted checkout &amp; 14-day satisfaction
            guarantee
          </span>
        </div>
      </motion.div>
    </div>
  );
}