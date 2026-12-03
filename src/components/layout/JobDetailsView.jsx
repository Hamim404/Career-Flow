"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
} from "@gravity-ui/icons";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { StatusBadge } from "@/components/shared/StatusBadge";

const DEFAULT_RESPONSIBILITIES = [
  "Architect and ship low-latency, resilient user interfaces with Next.js, React, and modern TypeScript.",
  "Partner directly with product designers and distributed systems engineers to craft effortless workflows.",
  "Establish reusable component patterns, performance budgets, and automated end-to-end observability.",
  "Mentor engineers through thoughtful RFCs, architecture reviews, and hands-on pair programming.",
];

const DEFAULT_REQUIREMENTS = [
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

function parseListField(value, fallback) {
  if (Array.isArray(value) && value.length > 0) return value;
  if (typeof value === "string" && value.trim()) {
    const items = value
      .split(/\r?\n|•/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (items.length > 0) return items;
  }
  return fallback;
}

function formatCompensation(job) {
  if (job.salary) return job.salary;
  const currency = job.currency || "$";
  const freq = job.frequency ? ` / ${job.frequency}` : "";
  if (job.minSalary && job.maxSalary) {
    return `${currency}${Number(job.minSalary).toLocaleString()} – ${currency}${Number(job.maxSalary).toLocaleString()}${freq}`;
  }
  if (job.minSalary) {
    return `From ${currency}${Number(job.minSalary).toLocaleString()}${freq}`;
  }
  if (job.maxSalary) {
    return `Up to ${currency}${Number(job.maxSalary).toLocaleString()}${freq}`;
  }
  return "Competitive compensation";
}

function formatPostedDate(job) {
  if (job.postedAt) return job.postedAt;
  if (!job.createdAt) return "Recently";
  const parsed = new Date(job.createdAt);
  if (Number.isNaN(parsed.getTime())) return "Recently";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function JobDetailsView({
  job,
  similarJobs = [],
  user = null,
}) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);

  const companyName = job.companyName || job.company || "Company";
  const accent = job.accentColor || "#6366F1";
  const initials =
    job.companyInitials || companyName.slice(0, 2).toUpperCase() || "CF";
  const workMode = job.workMode || (job.isRemote ? "Remote" : "On-site");
  const jobType = job.jobType || job.type || "Full-time";
  const salaryText = formatCompensation(job);
  const postedLabel = formatPostedDate(job);
  const statusValue = String(job.status || "active").toLowerCase();
  const isClosed = statusValue === "closed";

  const userRole = String(user?.role || "").toLowerCase();
  const isSeeker = userRole === "seeker";
  const isRecruiter = userRole === "recruiter";

  const jobId = String(job._id ?? job.id ?? "");
  const applyHref = `/jobs/${jobId}/apply`;
  const signInHref = `/auth/signin?redirect=${encodeURIComponent(applyHref)}`;

  const stackItems =
    Array.isArray(job.skills) && job.skills.length > 0
      ? job.skills
      : Array.isArray(job.tags)
        ? job.tags
        : [];

  const responsibilities = parseListField(
    job.responsibilities,
    DEFAULT_RESPONSIBILITIES,
  );
  const requirements = parseListField(
    job.requirements,
    DEFAULT_REQUIREMENTS,
  );

  const handleApplyClick = () => {
    if (isClosed) return;
    if (!user) {
      router.push(signInHref);
      return;
    }
    if (!isSeeker) return;
    router.push(applyHref);
  };

  const handleBookmarkClick = () => {
    if (!user) {
      router.push(signInHref);
      return;
    }
    setSaved((prev) => !prev);
  };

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
                        backgroundColor: `${accent}28`,
                        border: `1px solid ${accent}55`,
                      }}
                    >
                      {initials}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-zinc-200">
                        <Link
                          href={
                            job.companyId
                              ? `/companies/${job.companyId}`
                              : "/companies"
                          }
                          className="transition hover:text-indigo-400"
                        >
                          {companyName}
                        </Link>
                        <CircleCheck className="h-4 w-4 text-indigo-400" />
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-500">
                        <span>{job.category}</span>
                        <span>•</span>
                        <span>Posted {postedLabel}</span>
                      </div>
                    </div>
                  </div>

                  <StatusBadge status={statusValue} />
                </div>

                <h1 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  {job.title}
                </h1>

                {/* Highlight Pills */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200">
                    <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                    {job.location || "Flexible"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200">
                    <Briefcase className="h-3.5 w-3.5 text-indigo-400" />
                    {workMode} · {jobType}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 tabular-nums">
                    {salaryText}
                  </span>
                </div>

                {/* Tech Stack / Skills Tags */}
                {stackItems.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-5">
                    <span className="mr-1 text-xs text-zinc-500">
                      Core Stack:
                    </span>
                    {stackItems.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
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
                    {job.summary ||
                      `Join ${companyName} as a ${job.title} in ${job.category}. We value ownership, clear thinking, and craft over unnecessary meetings.`}
                  </p>
                </div>

                <div className="h-[1px] bg-white/[0.07]" />

                <div>
                  <h2 className="text-lg font-bold text-white">
                    What You&apos;ll Build
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {responsibilities.map((item) => (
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
                    {requirements.map((item) => (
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
                    Perks &amp; Benefits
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
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        isClosed ? "text-zinc-400" : "text-emerald-400"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isClosed ? "bg-zinc-400" : "animate-pulse bg-emerald-400"
                        }`}
                      />
                      {isClosed ? "Applications Closed" : "Actively Reviewing"}
                    </span>
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
                    <div className="text-xs text-zinc-400">
                      Compensation ({job.frequency || "period"})
                    </div>
                    <div className="mt-1 text-2xl font-bold text-white tabular-nums">
                      {salaryText}
                    </div>
                    <div className="mt-1 text-[11px] text-zinc-500">
                      Verified compensation band
                    </div>
                  </div>

                  {/* Quick Apply & Bookmark Buttons */}
                  <div className="mt-5 space-y-2.5">
                    {isRecruiter && (
                      <p className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
                        Recruiter accounts cannot apply to jobs. Sign in with a
                        job seeker account to apply.
                      </p>
                    )}

                    <Button
                      type="button"
                      isDisabled={isClosed || Boolean(user && !isSeeker)}
                      onClick={handleApplyClick}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110 disabled:opacity-50"
                    >
                      <Thunderbolt className="h-4 w-4" />
                      <span>
                        {isClosed
                          ? "Position Closed"
                          : !user
                            ? "Sign In to Apply"
                            : isSeeker
                              ? "Apply for This Role"
                              : "Seekers Only"}
                      </span>
                    </Button>

                    <Button
                      type="button"
                      onClick={handleBookmarkClick}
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
                        {workMode}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Employment Type</span>
                      <span className="font-medium text-zinc-200">
                        {jobType}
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
                        {postedLabel}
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
                    {companyName} has passed CareerFlow&apos;s domain and active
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
        {similarJobs.length > 0 && (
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
              {similarJobs.map((sim) => {
                const simId = sim._id || sim.id;
                const simCompany = sim.companyName || sim.company || "Company";
                const simMode =
                  sim.workMode || (sim.isRemote ? "Remote" : "On-site");
                return (
                  <Link
                    key={simId}
                    href={`/jobs/${simId}`}
                    className="group rounded-2xl border border-white/[0.08] bg-[#101118]/80 p-5 backdrop-blur-xl transition hover:border-indigo-500/40"
                  >
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span>{simCompany}</span>
                      <span className="inline-flex items-center gap-1 text-zinc-500">
                        <Clock className="h-3 w-3" />
                        {formatPostedDate(sim)}
                      </span>
                    </div>
                    <div className="mt-2.5 text-base font-semibold text-white group-hover:text-indigo-300">
                      {sim.title}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="text-zinc-400">{simMode}</span>
                      <span className="font-semibold text-emerald-300 tabular-nums">
                        {formatCompensation(sim)}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}