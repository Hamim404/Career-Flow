"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  Target,
  Rocket,
  CrownDiamond,
  Briefcase,
  ChartBar,
  Plus,
  Minus,
  ArrowRight,
  CircleCheck,
  ShieldCheck,
  Sparkles,
} from "@gravity-ui/icons";
import { motion, AnimatePresence } from "framer-motion";
import { PRICING_PLANS } from "@/lib/careerFlowData";
import { FadeInUp } from "@/components/motion/MotionPrimitives";

const ICON_MAP = {
  target: Target,
  rocket: Rocket,
  crown: CrownDiamond,
  briefcase: Briefcase,
  chartBar: ChartBar,
};

const COMPARISON_ROWS = {
  seeker: [
    {
      feature: "Monthly Job Applications",
      starter: "3 / month",
      pro: "Unlimited",
      elite: "Unlimited + Priority",
    },
    {
      feature: "Saved Roles & Shortlist",
      starter: "Up to 10",
      pro: "Unlimited",
      elite: "Unlimited",
    },
    {
      feature: "Application Status Tracking",
      starter: true,
      pro: true,
      elite: true,
    },
    {
      feature: "Verified Salary Benchmarks",
      starter: "Basic",
      pro: "Full Global",
      elite: "Full Global + Equity",
    },
    {
      feature: "AI Resume & Keyword Match Score",
      starter: false,
      pro: true,
      elite: true,
    },
    {
      feature: "Recruiter Profile Spotlight",
      starter: false,
      pro: "Top 15%",
      elite: "Featured #1 Pin",
    },
    {
      feature: "Direct Hiring Manager Introductions",
      starter: false,
      pro: false,
      elite: true,
    },
  ],
  recruiter: [
    {
      feature: "Active Concurrent Job Posts",
      starter: "Up to 3",
      pro: "Up to 10",
      elite: "Up to 50",
    },
    {
      feature: "Verified Company Profile Page",
      starter: true,
      pro: true,
      elite: true,
    },
    {
      feature: "Applicant Pipeline & Resume Viewer",
      starter: true,
      pro: true,
      elite: true,
    },
    {
      feature: "Featured Homepage Placement",
      starter: false,
      pro: "2x Boost",
      elite: "Unlimited Priority",
    },
    {
      feature: "Team Recruiter Seats",
      starter: "1 Seat",
      pro: "5 Seats",
      elite: "Unlimited Seats",
    },
    {
      feature: "Candidate Velocity Analytics",
      starter: "Basic",
      pro: "Full Funnel",
      elite: "Custom Exports",
    },
    {
      feature: "Dedicated Talent Success Partner",
      starter: false,
      pro: false,
      elite: true,
    },
  ],
};

const FAQ_ITEMS = [
  {
    q: "Can I start using CareerFlow completely free?",
    a: "Yes. Both Job Seekers and Recruiters have a Free Forever Starter tier—no credit card required. Seekers can apply to 3 roles per month and track statuses, while Recruiters can publish up to 3 active job openings once verified.",
  },
  {
    q: "How does the 25% yearly billing discount work?",
    a: "Switching to Yearly billing locks in a 25% discount across all Pro, Growth, Elite, and Enterprise plans for 12 months. You can upgrade, downgrade, or cancel renewal anytime from your dashboard billing page.",
  },
  {
    q: "Why does my company need verification before posting jobs?",
    a: "To eliminate spam and ghost listings, our team verifies each employer's corporate domain and active hiring status—usually within 2 business hours. Verified companies receive a green trust badge and 3.2× higher applicant engagement.",
  },
  {
    q: "What happens if I hit my free monthly application or job post limit?",
    a: "Your existing applications and active listings stay intact. To submit additional applications or unlock extra concurrent job slots immediately, you can upgrade to Pro or Growth in one click via Stripe Checkout.",
  },
];

export default function PricingPage() {
  const [audience, setAudience] = useState("seeker");
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const activePlans = PRICING_PLANS[audience];
  const comparisonData = COMPARISON_ROWS[audience];

  return (
    <div className="relative -mt-[84px] min-h-screen bg-[#07070A] pt-36 pb-28 text-white">
      {/* Top Aurora & Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[500px] w-[1040px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-600/25 via-violet-600/20 to-sky-500/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =================================================================
            1. HERO HEADER & DUAL SWITCH CONTROLS
        ================================================================== */}
        <FadeInUp className="text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-300 uppercase backdrop-blur-xl">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Transparent SaaS Pricing</span>
          </div>

          <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
            Pay for the leverage,{" "}
            <span className="bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              not the listings
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Start free forever. Upgrade when you want unlimited applications,
            priority recruiter visibility, or high-volume hiring slots.
          </p>

          {/* Dual Switchers: Role + Billing Cycle */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            {/* Seeker vs Recruiter Pill */}
            <div className="inline-flex rounded-full border border-white/12 bg-[#101119]/90 p-1 backdrop-blur-xl">
              {[
                { key: "seeker", label: "For Job Seekers" },
                { key: "recruiter", label: "For Recruiters" },
              ].map((tab) => {
                const active = audience === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setAudience(tab.key)}
                    className={`relative rounded-full px-5 py-2 text-xs font-semibold transition ${
                      active
                        ? "text-zinc-950"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pricing-page-audience"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Monthly vs Yearly Pill */}
            <div className="inline-flex items-center rounded-full border border-white/12 bg-[#101119]/90 p-1 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  billingCycle === "monthly"
                    ? "bg-white/12 text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("yearly")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  billingCycle === "yearly"
                    ? "bg-white/12 text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <span>Yearly</span>
                <span className="rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-2 py-0.5 text-[10px] font-bold text-white">
                  25% OFF
                </span>
              </button>
            </div>
          </div>
        </FadeInUp>

        {/* =================================================================
            2. 3-CARD GLASS PRICING GRID
        ================================================================== */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {activePlans.map((plan, index) => {
            const IconComponent = ICON_MAP[plan.icon] || CrownDiamond;
            const displayPrice =
              billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;

            const ctaHref =
              plan.monthlyPrice === 0
                ? "/auth/signup"
                : audience === "seeker"
                  ? "/dashboard/seeker/billing"
                  : "/dashboard/recruiter/billing";

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-8 backdrop-blur-2xl transition-all ${
                  plan.featured
                    ? "border-indigo-400/55 bg-gradient-to-b from-[#171928]/95 to-[#0E0F17]/95 shadow-[0_24px_80px_rgba(99,102,241,0.22),inset_0_1px_0_rgba(255,255,255,0.18)]"
                    : "border-white/[0.09] bg-[#0F1017]/85 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
                }`}
              >
                {plan.featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
                  />
                )}

                <div>
                  {/* Card Top */}
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] pb-6">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          plan.featured
                            ? "border-indigo-400/40 bg-indigo-500/20 text-indigo-300"
                            : "border-white/10 bg-white/[0.04] text-zinc-300"
                        }`}
                      >
                        <IconComponent className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="text-lg font-bold text-white">
                          {plan.name}
                        </h2>
                        <span className="text-[11px] font-semibold text-indigo-400">
                          {plan.badge}
                        </span>
                      </div>
                    </div>

                    <div className="text-right tabular-nums">
                      <span className="text-3xl font-bold text-white sm:text-4xl">
                        ${displayPrice}
                      </span>
                      <span className="text-xs text-zinc-500">/mo</span>
                    </div>
                  </div>

                  {/* Billing Subtitle */}
                  <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                    <span>{plan.tagline}</span>
                    {billingCycle === "yearly" && plan.monthlyPrice > 0 && (
                      <span className="text-emerald-400 tabular-nums">
                        Billed ${displayPrice * 12}/yr
                      </span>
                    )}
                  </div>

                  {/* Feature List */}
                  <ul className="mt-6 space-y-3.5">
                    {plan.features.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-zinc-300"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-xs bg-indigo-500/20 text-indigo-300">
                          <Plus className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA */}
                <div className="mt-8 pt-4">
                  <Button
                    as={Link}
                    href={ctaHref}
                    className={`flex h-11 w-full items-center justify-between rounded-xl px-5 text-sm font-semibold transition ${
                      plan.featured
                        ? "bg-white text-zinc-950 shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:bg-zinc-200"
                        : "border border-white/12 bg-white/[0.05] text-white hover:border-indigo-400/40 hover:bg-white/[0.1]"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* =================================================================
            3. DETAILED PLAN COMPARISON MATRIX TABLE
        ================================================================== */}
        <FadeInUp delay={0.12} className="mt-24">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Compare {audience === "seeker" ? "Job Seeker" : "Recruiter"} Plans
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Every tier includes encrypted profile security, verified company
              badges, and zero hidden fees.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0F1017]/80 shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.02] text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    <th className="px-6 py-4">Capability</th>
                    {activePlans.map((p) => (
                      <th
                        key={p.id}
                        className={`px-6 py-4 text-center ${
                          p.featured ? "text-indigo-300" : "text-white"
                        }`}
                      >
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm">
                  {comparisonData.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition hover:bg-white/[0.02]"
                    >
                      <td className="px-6 py-4 font-medium text-zinc-200">
                        {row.feature}
                      </td>
                      {[row.starter, row.pro, row.elite].map((val, i) => (
                        <td
                          key={i}
                          className="px-6 py-4 text-center text-xs font-medium text-zinc-300"
                        >
                          {typeof val === "boolean" ? (
                            val ? (
                              <CircleCheck className="mx-auto h-4 w-4 text-emerald-400" />
                            ) : (
                              <span className="text-zinc-600">—</span>
                            )
                          ) : (
                            <span
                              className={
                                i === 1 ? "font-semibold text-indigo-300" : ""
                              }
                            >
                              {val}
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeInUp>

        {/* =================================================================
            4. INTERACTIVE FAQ ACCORDION
        ================================================================== */}
        <FadeInUp delay={0.16} className="mx-auto mt-24 max-w-3xl">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-medium text-zinc-300">
              <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
              <span>Billing &amp; Plan FAQ</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1017]/80 backdrop-blur-xl transition hover:border-white/15"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-white sm:text-base"
                  >
                    <span>{item.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/[0.06] px-6 pt-3.5 pb-5 text-sm leading-relaxed text-zinc-400">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </FadeInUp>
      </div>
    </div>
  );
}
