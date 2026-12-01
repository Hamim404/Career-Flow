"use client";

import { useState, use } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  MapPin,
  Clock,
  Bookmark,
  CircleCheck,
  ShieldCheck,
  Thunderbolt,
  FileText,
  Xmark,
} from "@gravity-ui/icons";
import { motion, AnimatePresence } from "framer-motion";
import { FEATURED_JOBS } from "@/lib/careerFlowData";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { StatusBadge } from "@/components/shared/StatusBadge";

const RESPONSIBILITIES = [
  "Architect and ship low-latency, resilient user interfaces with Next.js, React, and modern TypeScript.",
  "Partner directly with product designers and distributed systems engineers to craft effortless workflows.",
  "Establish reusable component patterns, performance budgets, and automated end-to-end observability.",
  "Mentor engineers through thoughtful RFCs, architecture reviews, and hands-on pair programming.",
];

const REQUIREMENTS = [
  "4+ years of production experience building high-traffic web applications or developer tools.",
  "Deep command of React rendering performance, CSS architecture, and accessible UI engineering.",
  "Strong product intuition with an obsession for crisp micro-interactions and sub-100ms responsiveness.",
  "Clear written communication suited for async-first, globally distributed engineering teams.",
];

const BENEFITS = [
  "Competitive Base + Meaningful Equity",
  "100% Remote-First or Hybrid Hub Access",
  "Comprehensive Global Health & Dental",
  "$3,500 Annual Home Office & Learning Stipend",
  "Unlimited Paid Time Off + Winter Shutdown",
  "Latest Apple Silicon M-Series Hardware",
];

export default function JobDetailsPage({ params }) {
  const resolvedParams = use(params);
  const job =
    FEATURED_JOBS.find((item) => item.id === resolvedParams?.jobId) ||
    FEATURED_JOBS;

  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const similarJobs = FEATURED_JOBS.filter((j) => j.id !== job.id).slice(0, 3);

  return (
    <div className="relative -mt-[84px] min-h-screen bg-[#07070A] pt-32 pb-24 text-white">
      {/* Top Aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[920px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <FadeInUp>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to all open roles</span>
          </Link>
        </FadeInUp>

        {/* =================================================================
            2-COLUMN ROLE DETAILS & STICKY APPLY SIDEBAR
        ================================================================== */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT MAIN DESCRIPTION */}
          <div className="space-y-6 lg:col-span-8">
            {/* Hero Header Card */}
            <FadeInUp delay={0.05}>
              <div className="rounded-3xl border border-white/[0.1] bg-[#0F1017]/85 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl text-base font-bold text-white"
                      style={{
                        backgroundColor: `${job.accentColor}28`,
                        border: `1px solid ${job.accentColor}55`,
                      }}
                    >
                      {job.companyInitials}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-zinc-200">
                        <Link
                          href="/companies"
                          className="transition hover:text-indigo-400"
                        >
                          {job.company}
                        </Link>
                        <CircleCheck className="h-4 w-4 text-indigo-400" />
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-500">
                        <span>{job.category}</span>
                        <span>•</span>
                        <span>Posted {job.postedAt}</span>
                      </div>
                    </div>
                  </div>

                  <StatusBadge status="Active" />
                </div>

                <h1 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  {job.title}
                </h1>

                {/* Highlight Pills */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200">
                    <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200">
                    <Briefcase className="h-3.5 w-3.5 text-indigo-400" />
                    {job.workMode} · {job.jobType}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 tabular-nums">
                    {job.salary}
                  </span>
                </div>

                {/* Tech Stack Tags */}
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-5">
                  <span className="mr-1 text-xs text-zinc-500">
                    Core Stack:
                  </span>
                  {job.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInUp>

            {/* Structured Role Content */}
            <FadeInUp delay={0.12}>
              <div className="space-y-8 rounded-3xl border border-white/[0.08] bg-[#0F1017]/80 p-7 backdrop-blur-2xl sm:p-9">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    About the Role
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {job.summary} At {job.company}, you will join a high-trust,
                    low-ego product team shipping customer-facing improvements
                    daily. We value ownership, clear thinking, and craft over
                    unnecessary meetings.
                  </p>
                </div>

                <div className="h-[1px] bg-white/[0.07]" />

                <div>
                  <h2 className="text-lg font-bold text-white">
                    What You&apos;ll Build
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {RESPONSIBILITIES.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                      >
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="h-[1px] bg-white/[0.07]" />

                <div>
                  <h2 className="text-lg font-bold text-white">
                    What We Look For
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {REQUIREMENTS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="h-[1px] bg-white/[0.07]" />

                <div>
                  <h2 className="text-lg font-bold text-white">
                    Perks & Benefits
                  </h2>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {BENEFITS.map((benefit) => (
                      <div
                        key={benefit}
                        className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-zinc-200"
                      >
                        <Thunderbolt className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>

          {/* RIGHT STICKY APPLY & SNAPSHOT CARD */}
          <aside className="lg:col-span-4">
            <FadeInUp delay={0.1}>
              <div className="sticky top-28 space-y-5">
                <div className="rounded-3xl border border-white/[0.12] bg-[#101119]/85 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                      Application Ready
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      Actively Reviewing
                    </span>
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
                    <div className="text-xs text-zinc-400">
                      Annual Compensation
                    </div>
                    <div className="mt-1 text-2xl font-bold text-white tabular-nums">
                      {job.salary}
                    </div>
                    <div className="mt-1 text-[11px] text-zinc-500">
                      Verified salary band + equity package
                    </div>
                  </div>

                  {/* Quick Apply & Bookmark Buttons */}
                  <div className="mt-5 space-y-2.5">
                    <Button
                      type="button"
                      onClick={() => setApplyModalOpen(true)}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110"
                    >
                      <Thunderbolt className="h-4 w-4" />
                      <span>Apply with CareerFlow Profile</span>
                    </Button>

                    <Button
                      type="button"
                      onClick={() => setSaved((prev) => !prev)}
                      className={`flex h-10 w-full items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition ${
                        saved
                          ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-300"
                          : "border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
                      }`}
                    >
                      <Bookmark className="h-4 w-4" />
                      <span>{saved ? "Saved to Shortlist" : "Save Job"}</span>
                    </Button>
                  </div>

                  {/* Plan Quota Indicator */}
                  <div className="mt-5 rounded-xl border border-indigo-400/20 bg-indigo-500/10 p-3.5 text-xs">
                    <div className="flex items-center justify-between font-medium text-indigo-200">
                      <span>Free Seeker Quota</span>
                      <span className="tabular-nums">2 / 3 remaining</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-2/3 rounded-full bg-indigo-400" />
                    </div>
                  </div>

                  {/* Role Metadata Summary */}
                  <div className="mt-5 space-y-3 border-t border-white/[0.07] pt-5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Work Model</span>
                      <span className="font-medium text-zinc-200">
                        {job.workMode}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Employment Type</span>
                      <span className="font-medium text-zinc-200">
                        {job.jobType}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Department</span>
                      <span className="font-medium text-zinc-200">
                        {job.category}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Posted</span>
                      <span className="font-medium text-zinc-200">
                        {job.postedAt}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Company Verification Card */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#0F1017]/80 p-5 backdrop-blur-xl">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Admin-Verified Employer</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {job.company} has passed CareerFlow&apos;s domain and active
                    hiring verification checks.
                  </p>
                </div>
              </div>
            </FadeInUp>
          </aside>
        </div>

        {/* =================================================================
            SIMILAR OPEN ROLES
        ================================================================== */}
        <section className="mt-20">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Similar Open Roles
            </h2>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
            >
              <span>View all roles</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {similarJobs.map((sim) => (
              <Link
                key={sim.id}
                href={`/jobs/${sim.id}`}
                className="group rounded-2xl border border-white/[0.08] bg-[#101118]/80 p-5 backdrop-blur-xl transition hover:border-indigo-500/40"
              >
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>{sim.company}</span>
                  <span className="inline-flex items-center gap-1 text-zinc-500">
                    <Clock className="h-3 w-3" />
                    {sim.postedAt}
                  </span>
                </div>
                <div className="mt-2.5 text-base font-semibold text-white group-hover:text-indigo-300">
                  {sim.title}
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">{sim.workMode}</span>
                  <span className="font-semibold text-emerald-300 tabular-nums">
                    {sim.salary}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* =====================================================================
          GLASS QUICK APPLY MODAL (PURE UI PREVIEW)
      ====================================================================== */}
      <AnimatePresence>
        {applyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#101119]/95 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-indigo-400">
                    1-Click Application
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Apply to {job.title}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {job.company} · {job.location}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-zinc-400 hover:text-white"
                >
                  <Xmark className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {/* Attached Profile Resume Preview */}
                <div className="flex items-center justify-between rounded-2xl border border-indigo-400/25 bg-indigo-500/10 p-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-white">
                        Alex_Rivera_Resume_2026.pdf
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        Synced from your Seeker Profile
                      </div>
                    </div>
                  </div>
                  <StatusBadge status="Approved" size="xs" />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Cover Note (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder={`Share why you're excited to build with ${job.company}...`}
                    className="w-full rounded-2xl border border-white/10 bg-[#151722] p-3.5 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    onClick={() => setApplyModalOpen(false)}
                    className="h-10 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-xs font-semibold text-zinc-300"
                  >
                    Cancel
                  </Button>
                  <Button
                    as={Link}
                    href="/dashboard/seeker/applications"
                    className="h-10 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-6 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)]"
                  >
                    Submit Application
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
